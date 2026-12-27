#!/usr/bin/env node
'use strict';
/*
  Zombie Pop Top-Down home server.
  Serves the game to phones on the same Wi-Fi and lets two phones play together.
  No installs needed: just Node.js 16 or newer.

    node server.js            (uses port 8080)
    PORT=3000 node server.js  (pick another port)

  Then open the address it prints on both phones.
*/
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const PORT = +process.env.PORT || 8080, DIR = __dirname;
const FILES = { '/': 'index.html', '/index.html': 'index.html', '/icon-180.png': 'icon-180.png', '/icon-192.png': 'icon-192.png', '/icon-512.png': 'icon-512.png' };
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.js': 'text/javascript; charset=utf-8' };

/* The page asks for /home.js. Only this server answers it, so the same game file also works on its own
   (GitHub, Claude) where there is no home.js. It gives the page the same small "room" API the game uses there. */
const HOME_JS = `(function(){
if(window.claude)return;window.homeServer=true;
var ws=null,q=[],rooms={},me=null,reqs={},n=1,up=false,conn=[];
function send(m){var s=JSON.stringify(m);if(ws&&ws.readyState===1)ws.send(s);else q.push(s)}
function setUp(v){if(up===v)return;up=v;conn.forEach(function(f){try{f(v)}catch(e){}});for(var k in rooms)rooms[k]._conn(v)}
function open(){ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');
 ws.onopen=function(){q.forEach(function(s){ws.send(s)});q=[]};
 ws.onmessage=function(e){var m;try{m=JSON.parse(e.data)}catch(x){return}
  if(m.t==='hello'){me=m.peer;setUp(true);for(var k in rooms)rooms[k]._rejoin();return}
  if(m.t==='joined'&&reqs[m.id]){reqs[m.id](m);delete reqs[m.id];return}
  var r=rooms[m.r];if(r)r._msg(m)};
 ws.onclose=function(){setUp(false);setTimeout(open,1000)}}
function Room(name){var peers={},snap=Object.freeze([]),subs=[],csubs=[],mine={},pend=null,self=this,ons={};
 function mk(id,p,t){return Object.freeze({peer:id,by:null,isMe:id===me,sameTab:id===me,kind:'viewer',guest:false,presence:Object.freeze(p||{}),updatedAt:t||Date.now()})}
 function rebuild(){snap=Object.freeze(Object.keys(peers).map(function(k){return peers[k]}))}
 function note(kind,p){if(!pend){pend={joined:[],left:[],updated:[]};(window.requestAnimationFrame||setTimeout)(flush)}pend[kind].push(p)}
 function flush(){var c=pend;pend=null;if(!c)return;c.peers=snap;subs.slice().forEach(function(f){try{f(c)}catch(e){console.error(e)}})}
 this.name=name;
 this._msg=function(m){if(m.t==='peer'){var had=peers[m.peer];peers[m.peer]=mk(m.peer,m.p);rebuild();note(had?'updated':'joined',peers[m.peer])}
  else if(m.t==='left'&&peers[m.peer]){var p=peers[m.peer];delete peers[m.peer];rebuild();note('left',p)}
  else if(m.t==='emit'&&ons[m.topic])ons[m.topic].forEach(function(f){try{f({topic:m.topic,data:m.data,peer:m.peer,by:null,isMe:m.peer===me,sameTab:m.peer===me,kind:'viewer',guest:false})}catch(e){}})};
 this._set=function(list){peers={};list.forEach(function(x){peers[x.peer]=mk(x.peer,x.p)});peers[me]=mk(me,mine);rebuild();snap.forEach(function(p){note('joined',p)})};
 this._rejoin=function(){var id=n++;reqs[id]=function(m){self._set(m.peers)};send({t:'join',r:name,id:id,p:mine})};
 this._conn=function(v){csubs.forEach(function(f){try{f(v)}catch(e){}})};
 this.presence=function(patch){for(var k in patch){if(patch[k]===null)delete mine[k];else mine[k]=patch[k]}
  if(me){peers[me]=mk(me,JSON.parse(JSON.stringify(mine)));rebuild();note('updated',peers[me])}send({t:'pres',r:name,p:patch});return Promise.resolve()};
 this.peers=function(){return snap};
 this.onPeers=function(f){subs.push(f);Promise.resolve().then(function(){if(subs.indexOf(f)>=0)f({peers:snap,joined:snap,left:[],updated:[]})});return function(){var i=subs.indexOf(f);if(i>=0)subs.splice(i,1)}};
 this.emit=function(topic,data){send({t:'emit',r:name,topic:topic,data:data});return Promise.resolve()};
 this.on=function(topic,f){(ons[topic]=ons[topic]||[]).push(f);return function(){var a=ons[topic],i=a.indexOf(f);if(i>=0)a.splice(i,1)}};
 this.connected=function(){return up};
 this.onConnection=function(f){csubs.push(f);Promise.resolve().then(function(){f(up)});return function(){var i=csubs.indexOf(f);if(i>=0)csubs.splice(i,1)}};
 this.leave=function(){send({t:'leave',r:name});delete rooms[name];subs=[];csubs=[];return Promise.resolve()}}
var api={join:function(name){if(rooms[name])return Promise.resolve(rooms[name]);var r=new Room(name);rooms[name]=r;
  return new Promise(function(res,rej){var id=n++,done=false;reqs[id]=function(m){done=true;r._set(m.peers);res(r)};send({t:'join',r:name,id:id,p:{}});
   setTimeout(function(){if(!done){delete rooms[name];rej({code:'upstream_error',message:'no answer'})}},10000)})},
 connected:function(){return up},onConnection:function(f){conn.push(f);Promise.resolve().then(function(){f(up)});return function(){}}};
window.claude={use:function(name){return Promise.resolve(name==='room'?api:null)}};open()})();`;

/* ---- rooms: who is in each, and what each one last said about themselves ---- */
const rooms = new Map(); // name -> Map(peerId -> {sock, p})
let nextId = 1;
const roomOf = r => { if (!rooms.has(r)) rooms.set(r, new Map()); return rooms.get(r); };
const others = (room, id, msg) => { const s = JSON.stringify(msg); for (const [pid, m] of room) if (pid !== id) wsSend(m.sock, s); };
function leave(sock, r) {
  const room = rooms.get(r); if (!room || !room.has(sock.peer)) return;
  room.delete(sock.peer); sock.rooms.delete(r); others(room, sock.peer, { t: 'left', r, peer: sock.peer });
  if (!room.size) rooms.delete(r);
}
function onMessage(sock, text) {
  let m; try { m = JSON.parse(text); } catch { return; }
  if (!m || typeof m.r !== 'string' || !/^[a-z0-9][a-z0-9_.-]{0,47}$/.test(m.r)) return;
  if (m.t === 'join') {
    const room = roomOf(m.r), p = m.p && typeof m.p === 'object' ? m.p : {};
    room.set(sock.peer, { sock, p }); sock.rooms.add(m.r);
    wsSend(sock, JSON.stringify({ t: 'joined', id: m.id, r: m.r, peers: [...room].filter(([id]) => id !== sock.peer).map(([peer, x]) => ({ peer, p: x.p })) }));
    others(room, sock.peer, { t: 'peer', r: m.r, peer: sock.peer, p });
  } else if (m.t === 'pres') {
    const room = rooms.get(m.r), me = room && room.get(sock.peer); if (!me || !m.p || typeof m.p !== 'object') return;
    for (const k of Object.keys(m.p)) { if (m.p[k] === null) delete me.p[k]; else me.p[k] = m.p[k]; }
    others(room, sock.peer, { t: 'peer', r: m.r, peer: sock.peer, p: me.p });
  } else if (m.t === 'emit') {
    const room = rooms.get(m.r); if (room && room.has(sock.peer)) { const s = JSON.stringify({ t: 'emit', r: m.r, peer: sock.peer, topic: String(m.topic), data: m.data }); for (const [, x] of room) wsSend(x.sock, s); }
  } else if (m.t === 'leave') leave(sock, m.r);
}

/* ---- a tiny WebSocket, enough for this game ---- */
function wsSend(sock, text) {
  if (sock.destroyed) return; const b = Buffer.from(text); let h;
  if (b.length < 126) h = Buffer.from([0x81, b.length]);
  else if (b.length < 65536) { h = Buffer.alloc(4); h[0] = 0x81; h[1] = 126; h.writeUInt16BE(b.length, 2); }
  else { h = Buffer.alloc(10); h[0] = 0x81; h[1] = 127; h.writeBigUInt64BE(BigInt(b.length), 2); }
  sock.write(Buffer.concat([h, b]));
}
function upgrade(req, sock) {
  const key = req.headers['sec-websocket-key'];
  if (req.url !== '/ws' || !key) return sock.destroy();
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  sock.setNoDelay(true); sock.peer = 'p' + (nextId++).toString(36) + crypto.randomBytes(3).toString('hex'); sock.rooms = new Set();
  let buf = Buffer.alloc(0), parts = [];
  wsSend(sock, JSON.stringify({ t: 'hello', peer: sock.peer }));
  sock.on('data', d => {
    buf = Buffer.concat([buf, d]);
    while (buf.length >= 2) {
      const fin = buf[0] & 0x80, op = buf[0] & 0x0f, masked = buf[1] & 0x80; let len = buf[1] & 0x7f, o = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); o = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); o = 10; }
      if (len > 65536) return sock.destroy();
      const mo = o; if (masked) o += 4; if (buf.length < o + len) return;
      let pl = buf.subarray(o, o + len); if (masked) { const mk = buf.subarray(mo, mo + 4); pl = Buffer.from(pl); for (let i = 0; i < pl.length; i++) pl[i] ^= mk[i & 3]; }
      buf = buf.subarray(o + len);
      if (op === 8) { sock.end(Buffer.from([0x88, 0])); return; }
      if (op === 9) { sock.write(Buffer.concat([Buffer.from([0x8a, pl.length]), pl])); continue; }
      if (op === 10) continue;
      parts.push(pl); if (fin) { const t = Buffer.concat(parts).toString('utf8'); parts = []; onMessage(sock, t); }
    }
  });
  const bye = () => { for (const r of [...sock.rooms]) leave(sock, r); };
  sock.on('close', bye); sock.on('error', bye);
  const ping = setInterval(() => { if (sock.destroyed) return clearInterval(ping); sock.write(Buffer.from([0x89, 0])); }, 20000);
}

const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/home.js') { res.writeHead(200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-store' }); return res.end(HOME_JS); }
  const f = FILES[u]; if (!f) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(DIR, f), (e, data) => {
    if (e) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); res.end(data);
  });
});
server.on('upgrade', upgrade);
server.on('error', e => {
  if (e.code === 'EADDRINUSE') console.log('\n  Port ' + PORT + ' is already used by something else on this device.\n  Try another one:  PORT=' + (PORT + 1) + ' node server.js\n');
  else console.log('\n  The server could not start: ' + e.message + '\n');
  process.exit(1);
});
server.listen(PORT, () => {
  // Android (Termux) often refuses to list network addresses, so don't let that stop the server
  let ips = []; try { ips = Object.values(os.networkInterfaces()).flat().filter(a => a && (a.family === 'IPv4' || a.family === 4) && !a.internal).map(a => a.address); } catch { }
  console.log('\n  🎃 Zombie Pop Top-Down is running!\n');
  console.log('  Open this on both phones (same Wi-Fi):');
  if (ips.length) ips.forEach(ip => console.log('    http://' + ip + ':' + PORT));
  else console.log('    http://THIS-DEVICE-IP:' + PORT + '\n    (find the IP in this device\'s Wi-Fi settings, e.g. 192.168.1.23)');
  console.log('  On this same device you can also use http://localhost:' + PORT);
  console.log('\n  Press Ctrl+C to stop.\n');
});
