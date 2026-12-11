# Sauvage at Home: One DIY Recipe

[![make.fun · u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) [![rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/syarifuddin14okt-svg/make-fun-sauvage-recipe-01/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/leaderboard) [![reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/syarifuddin14okt-svg/make-fun-sauvage-recipe-01/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

> Inspired-by Sauvage, ~11ml, ~18% (original, not Dior's). On a 0.01g scale, 2.00g concentrate: TOP bergamot FCF oil 0.55g; HEART lavender oil 0.35g, Sichuan pepper oil 0.10g (tingle), star anise oil 0.05g (sweet); BASE ambroxan 0.75g (main dry woody-musky trail), vanilla absolute 0.20g to soften. In a glass bottle, add ambroxan, vanilla and 3g perfumer's alcohol (96% ethanol); swirl in warm—not boiling—water until dissolved. Add lavender, pepper, anise, bergamot last; top up 6g alcohol (9g total). Cap; macerate 14 days cool/dark, shake daily week one, rest 48h; coffee-filter only if hazy. Blotter-test first; next batch, if pepper bites swap 0.05g of it for lavender, if flat swap 0.05g lavender for bergamot (keeps 2.00g). Safety: patch-test inside elbow, wait 24h, stop if irritation occurs; avoid eyes/broken skin (FCF bergamot lowers phototoxicity risk). Flammable: no flames/sparks/heat. Mix ventilated, gloved; label date/strength, store upright cool/dark, away from children.

## Why it works

The formula keeps the public Sauvage architecture in believable balance: a generous bergamot opening, a lavender heart seasoned with small, measured doses of Sichuan pepper and star anise, and an ambroxan-led base softened by vanilla. Every material is weighed in grams summing to a 2.00g concentrate, the mixing order dissolves the solid base first and protects the volatile bergamot by adding it last, and the 9g of perfumer's alcohol sets a clear ~18% final concentration with a timed 14-day maceration. Safety is covered end to end: patch test, flammable-alcohol handling, ventilation, and labelled cool/dark storage.

## Run

Requires Node 22 or later (standard library only, no dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/sauvage-recipe-out node main.ts
cat /tmp/sauvage-recipe-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`. The output is deterministic: the same fixed 988-character recipe on every run. It also gives next-batch tuning swaps that preserve the 2.00g concentrate total.

## License

MIT — see [LICENSE](LICENSE).
