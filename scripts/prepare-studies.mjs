import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const sets = [
  { source: "theme-exploration", destination: "architecture", images: ["ocean", "desert", "polar", "clouds", "otherworlds"] },
  { source: "worlds", destination: "worlds", images: ["01-canopy-wetlands", "02-cloud-escarpment", "03-tidal-reef"] }
];

for (const set of sets) {
  const source = path.join(root, "design/2026-11-personal", set.source);
  const destination = path.join(root, "public/studies", set.destination);
  await mkdir(destination, { recursive: true });

  for (const name of set.images) {
    const result = await sharp(path.join(source, `${name}.png`))
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(destination, `${name}.webp`));
    console.log(`${set.destination}/${name}.webp: ${Math.round(result.size / 1024)} KB`);
  }
}
