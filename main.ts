// Kitchen Perfumery entry: one short inspired-by recipe, written to
// /output/entry.txt. Node standard library only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "Inspired by La Vie Est Belle: an original blend from its public notes, not the proprietary formula.",
  "Makes 50.0g: 10.0g fragrance oils, one per note, + 40.0g perfumer's alcohol. Weigh each into the bottle, taring (resetting to 0) between adds.",
  "Top: blackcurrant 0.6g, pear 0.9g. Heart: iris 1.2g, jasmine 1.0g, orange blossom 0.8g. Base: praline 2.0g, vanilla 1.8g, patchouli 0.7g, tonka bean 1.0g.",
  "1. Tare a 60ml dark glass spray bottle on a kitchen scale; add the 40.0g alcohol.",
  "2. Add base notes, swirl 30 seconds; add heart, swirl; add top last, cap, shake gently 10 seconds, label the date.",
  "3. Macerate 14 days in a cool dark cupboard: shake gently daily for 7 days, then leave undisturbed.",
  "Patch test: dab a little inside your wrist, wait 24 hours; wear only if no irritation appears.",
];

const text = lines.join("\n") + "\n";

// Gate self-check: UTF-8 text of 1-800 characters, not only whitespace.
const chars = [...text].length;
if (chars < 1 || chars > 800 || text.trim().length === 0) {
  throw new Error(`entry gate failed: ${chars} characters (need 1-800)`);
}

// Recipe self-check: all nine public notes present with gram amounts,
// the note oils summing to the stated 10.0g, and the patch-test note
// closing the text. Catches a typo'd amount or a dropped note before
// the entry is ever submitted.
const notes = [
  "blackcurrant", "pear", "iris", "jasmine", "orange blossom",
  "praline", "vanilla", "patchouli", "tonka bean",
];
let oilGrams = 0;
for (const note of notes) {
  const match = text.match(new RegExp(`${note} ([0-9]+\\.[0-9])g`));
  if (!match) throw new Error(`missing gram amount for note: ${note}`);
  oilGrams += Number(match[1]);
}
if (Math.abs(oilGrams - 10.0) > 1e-9) {
  throw new Error(`note oils sum to ${oilGrams}g, not the stated 10.0g`);
}
if (!lines[lines.length - 1].startsWith("Patch test:")) {
  throw new Error("patch-test note must be the final line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
