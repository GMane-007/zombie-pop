# Zombie Pop: Zombie King

A two-phone game inspired by the "survivor vs king of zombies" idea. One player is the **🔦 Survivor**
exploring a haunted house in first person; the other is the **👑 Zombie King**, who sees the house from
above and drops zombies in. You can also play alone against a computer king.

## Survivor
- Left side of the screen: move. Drag on the right side: turn. (Computer: WASD to move, ← → to turn)
- **🏏 Pumpkin bat**: whack zombies right in front of you (space)
- **🎃 Throw**: throws a pumpkin (2 damage). You start with 3; crates around the house give 2 more (F)
- **📡 Scanner**: shows every zombie nearby through the walls for 2 seconds; then it needs 6 seconds to recharge (E)
- Find the **5 golden pumpkins** (the gold arrow at the top points to the nearest), then the front door opens. Get out!
- If a zombie catches you, you lose a heart, and a zombie **steals your backpack** with all your pumpkins.
  Catch the zombie with the 🎒 to get them back. Lose all 3 hearts and the King wins.

## Zombie King
- Tap the map to drop the selected zombie. It costs energy, which slowly refills (up to 10):
  🧟 Zombie 2 · 🏃 Runner 4 (fast, 1 hit) · 👑 Big 8 (slow, 6 hits)
- You can't drop within the blue circle round the Survivor, and at most 6 zombies can be out at once.
- **👻 Boo!** plays a groan and shakes the Survivor's screen (every 8 seconds).

## Playing on two phones (home server, Termux)
```
cd ~/zombie-pop && git pull
cd king
PORT=8083 node server.js
```
Open `http://SERVER-IP:8083` on both phones. One taps **Play with a friend → I'm the Survivor** (or King) and gets a
4-digit number; the other taps **Join a game**. Use **🔄 Swap roles** between rounds.
