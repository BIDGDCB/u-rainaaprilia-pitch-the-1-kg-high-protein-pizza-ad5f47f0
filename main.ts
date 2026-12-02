// Pitch the 1 kg High-Protein Pizza.
// Writes one short pitch (<=600 chars) for a 1 kg high-protein pizza:
// a Greek-yogurt dough, passata, low-fat mozzarella and grilled chicken,
// adding up to roughly 150 g of protein in a whole kilo of pizza that any
// home cook can bake in a normal oven in 15 minutes. The joke lands at the
// end: it eats like a cheat meal while the macros read like a salad.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'One kilo of pizza, 150 grams of protein, zero guilt: a Greek-yogurt dough (300g yogurt, 300g flour) bakes into a golden, chewy crust, topped with passata, 150g of bubbling low-fat mozzarella and 200g of garlicky grilled chicken. It comes out of a normal home oven in 15 minutes, slices like a takeaway, eats like a cheat meal — and your macros will think you had a salad. Bake it tonight; your gym bag will thank you.';

if ([...ENTRY].length > 600) throw new Error('entry over 600 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
