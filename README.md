# Zombie Pop!

A tap game for little kids: throw jack-o'-lanterns at silly zombies before they reach the house.
20 levels with four bosses (a shielded mini boss, a zombie boss, a jumping werewolf and Frankenstein),
a level picker, an endless Horde mode, and an optional photo for the hero's face. The photo is picked
on the phone and stored only in that phone's browser; nothing is uploaded.

Play: https://gmane-007.github.io/zombie-pop/

Install: on iPhone open the link in Safari, then Share → Add to Home Screen. On Android open it in
Chrome, then ⋮ → Install app. It works offline once installed.

Updating: when you change `index.html`, bump the version in `sw.js` (`zombie-pop-v1` → `zombie-pop-v2`)
so installed copies pick up the new version.

## Zombie Pop Co-op (first person, 2 players)

A first-person version for two phones on the same Wi-Fi lives in [`coop/`](coop/). See
[coop/README.md](coop/README.md) for how to run it on a home server.

## Zombie Pop Top-Down

A top-down arena version with a joystick and auto lock-on lives in [`topdown/`](topdown/).
Play: https://gmane-007.github.io/zombie-pop/topdown/

## Zombie Pop: Zombie King (two phones, survivor vs king)

A first-person haunted house for one phone and a top-down "zombie king" map for the other. Lives in [`king/`](king/).
