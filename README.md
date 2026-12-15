# Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe

[![make.fun](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/fynix39/kitchen-perfumery-la-vie/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/fynix39/kitchen-perfumery-la-vie/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

An entry for the make.fun bounty above: one short DIY perfume recipe
inspired by La Vie Est Belle, built only from its public notes —
blackcurrant and pear on top; iris, jasmine and orange blossom at the
heart; praline, vanilla, patchouli and tonka bean at the base. It is
an original inspired-by blend, not the proprietary formula.

The recipe is designed for a first-timer at a kitchen table. Every
ingredient is in grams a kitchen scale can weigh (the smallest amount
is 0.6g), and the amounts add up in the open: 10.0g of fragrance
oils, one per note, plus 40.0g of perfumer's alcohol makes a 50.0g
batch. The split is base-heavy (top 1.5g, heart 3.0g, base 5.5g) to
match the sweet gourmand character the public notes imply. Mixing
runs alcohol, then base, heart, and the volatile top notes last,
followed by a dated 14-day maceration — a week of daily gentle
shaking, then a week undisturbed — and the text closes with a single
patch-test safety note.

`main.ts` (Node standard library only) writes the recipe to
`/output/entry.txt`. Before writing, it checks its own work: the text
must be 1–800 characters, all nine notes must carry gram amounts
summing to the stated 10.0g, and the patch-test note must be the
final line. Any failure throws instead of writing a bad entry.

The final text:

> Inspired by La Vie Est Belle: an original blend from its public notes, not the proprietary formula.
> Makes 50.0g: 10.0g fragrance oils, one per note, + 40.0g perfumer's alcohol. Weigh each into the bottle, taring (resetting to 0) between adds.
> Top: blackcurrant 0.6g, pear 0.9g. Heart: iris 1.2g, jasmine 1.0g, orange blossom 0.8g. Base: praline 2.0g, vanilla 1.8g, patchouli 0.7g, tonka bean 1.0g.
> 1. Tare a 60ml dark glass spray bottle on a kitchen scale; add the 40.0g alcohol.
> 2. Add base notes, swirl 30 seconds; add heart, swirl; add top last, cap, shake gently 10 seconds, label the date.
> 3. Macerate 14 days in a cool dark cupboard: shake gently daily for 7 days, then leave undisturbed.
> Patch test: dab a little inside your wrist, wait 24 hours; wear only if no irritation appears.
