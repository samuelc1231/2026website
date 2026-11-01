import { readdir, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const source = path.join(root, "design/2026-11-personal/images");
const destination = path.join(root, "public/gardens");
await mkdir(destination, { recursive: true });

for (const name of (await readdir(source)).sort()) {
  if (!/^(0[4-9]|1[0-2])-.*\.png$/.test(name)) continue;

  const output = name.replace(/\.png$/, ".webp");
  const result = await sharp(path.join(source, name))
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(destination, output));
  console.log(`${output}: ${Math.round(result.size / 1024)} KB`);
}
