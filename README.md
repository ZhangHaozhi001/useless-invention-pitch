# The Useless Invention Pitch Tank — ChillWire

[![Useless Invention Pitch Tank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![Rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/ZhangHaozhi001/useless-invention-pitch/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![Reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/ZhangHaozhi001/useless-invention-pitch/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

ChillWire is a gloriously pointless invention pitched in a single sentence for The Useless Invention Pitch Tank. It takes something a freezer does quietly and for free, then makes it slower, weaker, and dependent on a USB cable — while somehow still sounding like a product launch.

Here is the entry, exactly as submitted:

> Meet ChillWire, the USB-powered ice cube tray: four hours to freeze a single cube, but the little LED tells you exactly how disappointed to be.

## The pitch

The joke lands because every detail works against the product. A normal ice cube tray needs no power, no cable, and no waiting-room patience, yet ChillWire asks for four hours of USB power to produce just one cube. The LED is the punchline: it adds no cooling power at all, it only reports your disappointment back to you with electronic precision. It is the classic useless invention formula — real engineering effort spent solving a problem nobody has, worse than the free alternative, with a confident gadget name on top.

## How it works

The program in `main.ts` does one small job and does it carefully:

- The pitch sentence is stored as a single constant in the source file.
- Before writing anything, the program checks that the sentence is between 1 and 200 characters long, and throws an error if it falls outside that range.
- It then creates the `/output` directory if needed and writes the sentence to `/output/entry.txt` in UTF-8, with no trailing newline, so the file contains the pitch and nothing else.

Run it with a TypeScript-capable Node runtime and the entry file appears at `/output/entry.txt`, ready for the contest to read.

## License

MIT — see the `LICENSE` file in this repository for the full text.
