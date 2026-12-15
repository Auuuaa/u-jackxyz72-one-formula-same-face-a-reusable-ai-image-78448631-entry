import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "SAME FACE: MIRA",
  "FACE LOCK (verbatim): Mira, 34, long oval face, high cheekbones, narrow jaw, small chin; close-set almond hazel eyes, heavy lids, low straight brows; long straight nose, upturned tip; thin upper/full lower lip, gap front teeth; warm olive skin, pores, freckles over nose, mole left jaw; center-part black hair, widow's peak.",
  "STYLE+LIGHT: muted 35mm photo, fine grain, teal/ochre/bone palette, soft key left 45deg, warm 3800K, right rim, low contrast.",
  "TEMPLATE: '[FACE LOCK], [POSE=3/4 gaze], [WARDROBE=ochre linen], [SCENE], [CAMERA=85mm f/2.8 eye-level], [STYLE+LIGHT], same seed+reference, high face weight.' Slots only.",
  "SCENES: 1 Dawn bakery, paper bag, gap teeth+mole. 2 Rainy tram, wet coat, same brows/nose/jaw. 3 Rooftop dusk, herbs, same eyes/hairline, left key.",
  "NEG: other person, filter, plastic skin, changed eyes/mole, flash, neon.",
  "CHECK fail=rerun: almond hazel close-set eyes? left mole only? widow's peak? pores+freckles? warm left key? palette? 5-finger hands? grain?",
];

// Gate: UTF-8 text, 1-1000 characters, not only whitespace.
const entry: string = lines.join("\n") + "\n";

if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if ([...entry].length < 1 || [...entry].length > 1000) {
  throw new Error(`entry length ${[...entry].length} outside gate 1-1000`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? import.meta.dirname;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${[...entry].length} characters)`);
