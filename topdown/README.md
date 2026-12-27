# Zombie Pop Top-Down

A top-down arena version of Zombie Pop for one player. Zombies come from every side; move with a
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
