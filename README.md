# Baccarat Rouge 540: Write the Home Recipe

[![make.fun · u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/salim2242005/baccarat-rouge-540-home-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/salim2242005/baccarat-rouge-540-home-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

An original inspired-by DIY recipe that recreates the Baccarat Rouge 540 scent at home from its public notes: saffron and jasmine on top, amberwood and ambergris in the heart, and fir balsam, cedarwood, sugar cane, ambroxan and oakmoss in the base.

## The recipe

10 ml EDT at 12.5%: 25 drops of concentrate in total (1.25 ml) — saffron 2, jasmine absolute 4, amberwood 3, ambergris tincture 2, fir balsam 3, cedarwood 4, ambroxan 10% solution 4, oakmoss absolute 1, sugar cane accord 2 — mixed in that order into a glass vial, then diluted with 8.75 ml perfumer's alcohol (1.25 + 8.75 = 10 ml) and macerated 3 weeks in a cool dark place, shaking once a week.

## Run

```sh
node main.ts
```

`main.ts` writes the recipe to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). Before writing, it checks the entry against the 1–1000 character gate and verifies its own proportions: 25 drops total, 1.25 ml + 8.75 ml = 10 ml, 1.25 / 10 = 12.5%.
