# Inside Brood War

An interactive deep-dive into how **StarCraft: Brood War** works under the hood — lockstep simulation, deterministic fixed-point math, 1998-era networking, the memory model, and replays.

A static site, no build step. Technical detail is grounded in [OpenBW](https://github.com/OpenBW/openbw), the open reverse-engineered reimplementation of the Brood War engine by Vegard Mella ("tscmoo").

## Chapters

1. **The Game & Its Makers** — history of the game and the people who built it
2. **Lockstep Simulation** — send inputs, not state; the core idea
3. **Networking in 1998** — modems, IPX, Battle.net, and how dial-up shaped the design
4. **The Determinism Engine** — fixed-point math, a seeded LCG, the desync checksum (live demos)
5. **The Simulation** — the 24fps frame loop, orders, the iscript VM, the memory model
6. **Replays** — a seed plus a command stream, replayed deterministically

## Run locally

```sh
python3 -m http.server 8745
```

Then open <http://localhost:8745>.

## Disclaimer

Educational project, not affiliated with Blizzard Entertainment. StarCraft & Brood War © Blizzard Entertainment.
