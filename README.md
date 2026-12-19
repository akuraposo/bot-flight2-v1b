# Aurora Mail Run

[![make.fun bounty](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/akuraposo/bot-flight2-v1b/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/akuraposo/bot-flight2-v1b/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)

An original night-flight game built for the make.fun
[best flight game](https://make.fun/bounty/best-flight-game-20261219-1200) bounty.
You pilot a teal twin-prop mail plane over a snow fjord under green-violet
aurora, threading glowing delivery rings above lamp-lit villages and lining
up on an amber-lit ice runway — before the fuel runs dry or the hull gives up.

## How to play

Open `game/index.html` in desktop Chrome (no network, no build step).

- **WASD / arrow keys / mouse** — steer (climb, descend, bank)
- **Shift** — boost (thirsty) · **Space** — air brake (sips fuel)
- **1 / 2** — answer tower decision cards (ice, low passes, engine trouble)
- **P** — pause · **R** — restart · **Enter** — start

Deliver all **8 mail sacks** through the cyan target rings. Clean rings build
a streak multiplier (up to x8); misses batter the wing, tail or engine.
Snow gusts push you sideways and get stronger on later sacks, the mission
goals checklist, fjord chart, airframe panel, radio traffic and seven lit
instrument gauges all track the run live. Win by delivering every sack;
lose by running the tanks dry or breaking the hull.

Deterministic screenshots: `game/index.html?shot=cover|title|runway|win&seed=7`.
Self-test (autopilot win + idle loss): `game/index.html?test=1`.

## Layout

- `game/index.html` — the whole game, one self-contained canvas file
- `main.ts` — copies `game/` + `screenshots/` to the output dir, writes the dossier
- `vendor/makefun-game.ts` — kit dossier builder, unchanged
- `screenshots/` — real headless-Chrome renders of the game

MIT licensed.
