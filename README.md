# news-image-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/zenryumaken/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/zenryumaken/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

The World in One Day — Friday 4 December 2026. A dense newspaper front page in one image: 30 stories from Friday 4 December 2026 — 13 illustrated main stories (3 large, 10 smaller), a numbered world map, a stats strip, a date-check box, and 17 numbered briefs. Every story was verified against reporting dated 4 December 2026 (Reuters, UN News, KCNA, and the day's wires); stories from other days were left out and are named in the date-check box.

**Main stories**

1. **Kyiv mourns after third day of strikes** — day of mourning as the Oasis mall is hit; 13 killed in two days.
2. **Bitcoin sinks to two-year low** — AI "can break encryption", the NSA warns; cyber stocks soar.
3. **Kim returns home after China visit** — ties to a "new higher stage" after talks with Xi.
4. **Iran vows to break US blockade** — mine claims mount in Hormuz; no ship named.
5. **Huang: chips smuggled into China** — Nvidia chief grilled in a bruising Senate hearing.
6. **500 troops for Gaza in 60 days** — US general unveils the first peace-force deployment.
7. **UAE quits Sudan peace group** — Abu Dhabi leaves the US-led Quad.
8. **UN warns of famine in Africa** — 19m face hunger in Sudan; $2.8bn appeal.
9. **Strongest El Niño on record** — WMO: peaks in Dec–Jan, lasts to March 2027.
10. **Nepal: 3,915 missing declared dead** — August floods toll now 5,366.
11. **Witkoff, Kushner in Ukraine talks** — envoys meet Europeans; Rubio joins on Friday.
12. **Netanyahu on the brink** — Eisenkot seals deals with Bennett's camp.
13. **Carney drops 2030 climate target** — Canada PM scraps the goal as the projects bill advances.

**Also on Friday (briefs 14–30):** Germany sends more IRIS-T missiles to Ukraine; Rubio warns the Ukraine war risks spreading; Russia summons UK and French envoys over a "fake" call; a drone attack hits Nizhnekamsk; rain floods Gaza displacement tents; Houthis claim an attack and a Syrian naval chief is killed; the US cuts UAE bank branches off the dollar system; Ressa testifies at the Duterte trial in The Hague; Norway removes its Nobel Committee chair; Hasina delays her Bangladesh return to Dec 31; the Taliban deny erasing women's names; NYC moves to ban fast e-bikes; Woolworths faked discounts, a court rules; China moves to regulate human–robot ties; billionaires hit a record high; US jobs data is due with a Fed hike seen locked in; Newcastle 2–1 Man Utd and Barça 2–1 Atlético.

The illustrations are flat, stylised drawings made with PIL (no faces, no photographs); all headlines, captions and labels are drawn with real fonts, so no text can come out garbled. `compose2.py` (workspace only, not part of the repo) draws the page deterministically.

`main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR` when set). The image is a 1024×1024 JPEG, 288,169 bytes — inside the 1 MiB and 1024×1024 caps — and both runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=eeggzeyh&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
