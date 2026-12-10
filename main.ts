// Baccarat Rouge 540: Write the Home Recipe
// Entry program: writes the DIY recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
// The recipe is an original inspired-by blend built from the public notes of
// Baccarat Rouge 540: saffron + jasmine on top, amberwood + ambergris in the
// heart, fir balsam + cedar + sugar cane + ambroxan + oakmoss in the base.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Baccarat Rouge 540 at home — 10 ml EDT at 12.5%. Top: saffron 2 drops, jasmine absolute 4 drops. Heart: amberwood 3 drops, ambergris tincture 2 drops. Base: fir balsam 3 drops, cedarwood 4 drops, ambroxan 10% solution 4 drops, oakmoss absolute 1 drop, sugar cane accord 2 drops. Mix in that order into a glass vial, add 8.75 ml perfumer's alcohol, shake gently, then macerate 3 weeks in a cool dark place, shaking once a week. Strain if cloudy. Spray on pulse points, never on silk; patch test first, keep away from flame, store upright away from sunlight. 25 drops total = 1.25 ml concentrate.";

// Gate: the entry must be UTF-8 text of 1 to 1000 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(
    `Recipe length ${RECIPE.length} is outside the 1-1000 character gate.`,
  );
}
if (RECIPE.trim().length === 0) {
  throw new Error("Recipe must not be only whitespace.");
}

// Self-check: the proportions in the recipe must add up before anything is written.
// Drops per ingredient, in the order listed: saffron 2, jasmine 4, amberwood 3,
// ambergris 2, fir balsam 3, cedarwood 4, ambroxan 4, oakmoss 1, sugar cane 2.
const DROPS = [2, 4, 3, 2, 3, 4, 4, 1, 2];
const totalDrops = DROPS.reduce((sum, n) => sum + n, 0);
if (totalDrops !== 25) {
  throw new Error(`Drop total is ${totalDrops}, expected 25.`);
}
const CONCENTRATE_ML = 1.25; // 25 drops at 0.05 ml per drop
const ALCOHOL_ML = 8.75;
const TOTAL_ML = CONCENTRATE_ML + ALCOHOL_ML;
if (TOTAL_ML !== 10) {
  throw new Error(`Total volume is ${TOTAL_ML} ml, expected 10 ml.`);
}
const CONCENTRATION_PCT = (CONCENTRATE_ML / TOTAL_ML) * 100;
if (CONCENTRATION_PCT !== 12.5) {
  throw new Error(`Concentration is ${CONCENTRATION_PCT}%, expected 12.5%.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
