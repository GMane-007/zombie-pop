# Zombie Pop Top-Down

A top-down arena version of Zombie Pop for one or two players. Zombies come from every side; move with a
joystick and hold the throw button. Pumpkins lock on to the closest zombie.

Play: https://gmane-007.github.io/zombie-pop/topdown/ (or copy this folder to any web server; it's one file plus icons)

## Controls
- **Joystick**: touch and drag anywhere on the left side of the screen (computer: arrow keys or WASD)
- **🎃 Throw** (hold): throws at the closest zombie, marked with a red circle (computer: space)
- **Candy corn bomb**: one per level, thrown at the biggest crowd nearby (computer: B)

## Speeds (compared with the player)
| Who | Speed |
|---|---|
| Regular zombie | 0.6 |
| Every 15th zombie (red shirt, red eyes, speed lines) | 1.3 |
| Mini Boss (shield) | 1.6 while his shield is up, 0.8 after it breaks |
| Werewolf | 1.45, and he leaps sideways to dodge pumpkins |
| Zombie Boss (crown) | 0.75, but takes 35 hits |
| Frankenstein | 0.5, rushing at 1.25 for a moment every 10 hits |

When a monster touches you, you lose a heart, it gets knocked back, and you blink for a moment
so you can get away. 3 hearts per level. 16 levels; progress is saved on the phone.

## Modes
- **Levels**: 16 levels with the four bosses
- **♾️ Horde**: endless waves that keep getting busier, with mini bosses mixed in; a new bomb each wave, a heart back every 30 points, best score saved
- **👫 Play with a friend**: two phones on the same Wi-Fi through the home server. One phone starts (gets a 4-digit number), the other joins. Shared hearts; zombies chase whoever is closest; the friend shows in pink with a 💗

## Two players on the home server (Termux)
```
cd ~/zombie-pop/topdown
termux-wake-lock
PORT=8082 node server.js
```
Open `http://SERVER-IP:8082` on both phones (type `http://`). Co-op (8081) and Top-Down (8082) can run at the same time;
start each in its own Termux session (swipe in from the left → New session).
