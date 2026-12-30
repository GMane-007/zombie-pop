# Zombie Pop Co-op

A first-person version of Zombie Pop for one or two players.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole game (one file) |
| `server.js` | The home server: serves the game and connects two phones. No installs needed besides Node.js |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | Home-screen icons |

To put it on a server, copy this whole folder there and run `node server.js` inside it.

## Run it on the home server (Termux on Android)

First time only:
```
pkg install git          # Node is already there as nodejs-lts; answer "n" if pkg offers to swap it
git clone https://github.com/GMane-007/zombie-pop
```

Every time:
```
cd ~/zombie-pop/coop
termux-wake-lock          # stops Android putting the server to sleep
PORT=8081 node server.js  # 8080 is already used by Zoom Room Racers
```

Any other computer with Node.js 16+ works the same way: `cd` into this folder and run `PORT=8081 node server.js`.

## Open it on the phones

- Same Wi-Fi as the server. Type the address **with `http://`**: `http://SERVER-IP:8081`
- If the server can't print its IP, find it on the server device: Settings → Wi-Fi → tap the network.
- "This site can't provide a secure connection" means the phone tried https. Type `http://` yourself,
  or turn off Chrome → Settings → Privacy and security → Always use secure connections.
- On the server device itself you can use `http://localhost:8081`.

## Playing together

One phone: **Play with a friend → Start a game** (shows a 4-digit number).
Other phone: **Play with a friend → Join a game** and type the number.
The phone that starts picks the level (or Horde). Hearts are shared; there are 50% more zombies with two players.

## Controls

- Hold **◀ ▶** to slide, hold **🎃** to keep throwing (computer: arrow keys and space)
- **Candy corn bomb** (button above the 🎃): one per level, one per Horde wave. Explodes on a zombie or after 2 seconds (computer: B)

## What's in the game

- 23 levels and 5 bosses: shielded Mini Boss, crowned Zombie Boss (fast), Werewolf (leaps sideways to dodge), Frankenstein (lightning rush every 10 hits), Vampire (every 5 hits he turns into a cloud of bats that pumpkins pass through, flies to a new spot and lets out little bats; bats that reach you flap in your face but don't take a heart)
- **Every level is different**: tiny zombies, chunky zombies, conga lines, foggy nights, lights out (flashlight), wiggly zombies, stampedes and a candy corn party (3 bombs)
- **Golden zombie** ✨ sneaks into each level: it's twice as fast and cartwheels out of the way of the first pumpkin. Pop it for a prize: 🌟 super pumpkins that go through zombies (8 s), ❄️ freeze (5 s), 🫧 bubble shield (blocks one hit) or ❤️ an extra heart
- **Stars**: ⭐⭐⭐ for no hits, ⭐⭐ for one hit, ⭐ for finishing. Best stars show on the level picker
- **Pop tracker**: 🎃 your pops (and 💗 your friend's), 🔥 combo for quick pops, the next boss countdown, and all-time pops saved on the phone
- Final level, **Monster Party**: the Werewolf, Frankenstein and the Vampire all come at once
- Hits knock off arms and legs; limbs, heads and goo stay on the grass for a while; pumpkins have trails and explode with a flash
- **Horde mode**: endless waves that get faster, with mini bosses mixed in; a heart back every 30 points; best score saved on each phone
- Progress and best score are saved on each phone separately

## Updating

```
cd ~/zombie-pop
git pull
cd coop
PORT=8081 node server.js
```
Press Ctrl+C first to stop the old server, then reload the game on the phones.

## Also playable

- One player, no server: https://gmane-007.github.io/zombie-pop/coop/
- Source: https://github.com/GMane-007/zombie-pop (folder `coop/`)
