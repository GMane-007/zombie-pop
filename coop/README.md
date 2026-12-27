# Zombie Pop Co-op

A first-person version of Zombie Pop. Slide left and right in front of your house and throw
jack-o'-lanterns straight ahead at the zombies walking toward you. 16 levels, with a shielded
mini boss, a crowned zombie boss, a werewolf that jumps over pumpkins and Frankenstein.
Two players can team up on two phones: they share hearts, see each other's pumpkins, and
both appear on the radar.

Controls: hold ◀ ▶ to move, hold 🎃 to keep throwing. On a computer: arrow keys and space.

## Play together on your home Wi-Fi

You need Node.js 16 or newer on the home server. Nothing else to install.

```
git clone https://github.com/GMane-007/zombie-pop
cd zombie-pop/coop
node server.js
```

It prints an address such as `http://192.168.1.20:8080`. Open it on both phones (same Wi-Fi).
On one phone tap **Play with a friend → Start a game**; it shows a 4-digit number.
On the other phone tap **Play with a friend → Join a game** and type the number.

### On an Android phone or tablet with Termux

```
pkg install nodejs git
git clone https://github.com/GMane-007/zombie-pop
cd zombie-pop/coop
termux-wake-lock
node server.js
```

If it can't show the address, look up the device's IP in Android's Wi-Fi settings (tap the
connected network) and open `http://THAT-IP:8080` on the phones. Keep Termux open while you play.
`termux-wake-lock` stops Android from putting the server to sleep.

Use another port with `PORT=3000 node server.js`. To keep it running after you log out,
run it with your usual tool (for example `pm2 start server.js --name zombie-coop`, or a systemd service).

To update later: `git pull` in the `zombie-pop` folder, then restart `node server.js`.

## Playing alone

Open https://gmane-007.github.io/zombie-pop/coop/ (one player only there), or the home server address.
