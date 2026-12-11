// Sauvage at Home: One DIY Recipe — one original inspired-by formula.
//
// Draft: named the six public notes and said to use "more bergamot and
// ambroxan than the spices", macerate "a few weeks", patch-test and avoid
// flames (267 chars). Critique: nothing was measurable, there was no mixing
// order, no dilution or final concentration, maceration was vague, and
// safety missed ventilation and storage; it also ignored that ambroxan and
// vanilla absolute are solids/thick and must be dissolved first.
//
// Revision 1: gave a weighable 2.00g concentrate (bergamot FCF 0.55g;
// lavender 0.35g, Sichuan pepper 0.10g, star anise 0.05g; ambroxan 0.75g,
// vanilla absolute 0.20g), dissolved the base in 3g of 96% perfumer's
// alcohol, added heart then bergamot last, topped up with 6g more alcohol
// for ~18% final strength, macerated 14 days dark with daily shaking in
// week one plus a 48h rest, and added patch test, flammability,
// ventilation and storage (733 chars).
//
// Revision 2: used the remaining space for workability — a 0.01g
// scale, why each share is sized as it is (ambroxan largest for the dry
// woody-musky trail, pepper/anise kept low so they season rather than
// dominate), warm-not-boiling water for dissolving, blotter test before
// skin, coffee-filter only if hazy, FCF bergamot's lower phototoxicity
// risk, and eyes/broken-skin cautions — then trimmed wording to fit the
// 1000-character gate at 985 characters.
//
// Revision 3: added next-batch tuning (halve pepper if it bites, add
// bergamot if flat) and date/strength labelling, funded by trimming
// filler (995 chars). Critique: the tuning changed the 2.00g total and
// was ambiguous about which batch to adjust, and the patch test never
// said to stop on irritation.
//
// Revision 4 (final): tuning is now explicit next-batch 0.05g swaps
// (pepper→lavender, lavender→bergamot) preserving the 2.00g total,
// added stop-if-irritation, and trimmed flammability/mixing wording to
// land at 988 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry: string =
  "Inspired-by Sauvage, ~11ml, ~18% (original, not Dior's). On a 0.01g scale, 2.00g concentrate: TOP bergamot FCF oil 0.55g; HEART lavender oil 0.35g, Sichuan pepper oil 0.10g (tingle), star anise oil 0.05g (sweet); BASE ambroxan 0.75g (main dry woody-musky trail), vanilla absolute 0.20g to soften. In a glass bottle, add ambroxan, vanilla and 3g perfumer's alcohol (96% ethanol); swirl in warm—not boiling—water until dissolved. Add lavender, pepper, anise, bergamot last; top up 6g alcohol (9g total). Cap; macerate 14 days cool/dark, shake daily week one, rest 48h; coffee-filter only if hazy. Blotter-test first; next batch, if pepper bites swap 0.05g of it for lavender, if flat swap 0.05g lavender for bergamot (keeps 2.00g). Safety: patch-test inside elbow, wait 24h, stop if irritation occurs; avoid eyes/broken skin (FCF bergamot lowers phototoxicity risk). Flammable: no flames/sparks/heat. Mix ventilated, gloved; label date/strength, store upright cool/dark, away from children.";

const length = [...entry].length;
if (length < 1 || length > 1000 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-1000 non-blank characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${outputPath} (${length} characters)`);
