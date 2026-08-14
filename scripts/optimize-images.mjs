import sharp from "sharp";
import { mkdirSync, readdirSync } from "node:fs";
import { join, parse } from "node:path";

const SRC_DIR = "assets/images/original";
const OUT_DIR = "public/images";

mkdirSync(OUT_DIR, { recursive: true });

const files = readdirSync(SRC_DIR).filter((f) => /\.(jpe?g|png)$/i.test(f));

for (const file of files) {
  const { name } = parse(file);
  const srcPath = join(SRC_DIR, file);
  const img = sharp(srcPath);
  const meta = await img.metadata();

  await sharp(srcPath)
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(join(OUT_DIR, `${name}.jpg`));

  await sharp(srcPath)
    .webp({ quality: 82 })
    .toFile(join(OUT_DIR, `${name}.webp`));

  console.log(`${file}: ${meta.width}x${meta.height} -> optimized jpg + webp`);
}

console.log("Done.");
