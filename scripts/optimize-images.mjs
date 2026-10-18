// One-off: resize every image in public/images to its largest on-screen size
// (×2 for retina) and convert to WebP, replacing the originals.
// Usage: node scripts/optimize-images.mjs
import { readdir, stat, unlink } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";

const ROOT = join(process.cwd(), "public", "images");

// Longest edge to keep per folder; the hero photo is shown largest
const MAX = { class: 1100, team: 720, "": 727 };
const OVERRIDE = { "hiit-mat": 1400 };

let before = 0;
let after = 0;

for (const dir of ["", "class", "team"]) {
  const folder = join(ROOT, dir);
  for (const file of await readdir(folder)) {
    const src = join(folder, file);
    if ((await stat(src)).isDirectory() || file.endsWith(".webp")) continue;

    const { name } = parse(file);
    const out = join(folder, `${name}.webp`);
    const max = OVERRIDE[name] ?? MAX[dir];

    before += (await stat(src)).size;
    await sharp(src)
      .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
      .webp({ quality: name === "logo" ? 90 : 72, effort: 6 })
      .toFile(out);
    after += (await stat(out)).size;
    await unlink(src);
    console.log(`✓ ${dir ? dir + "/" : ""}${name}.webp`);
  }
}

console.log(`\n${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`);
