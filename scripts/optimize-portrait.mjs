/**
 * Portrait de la page À propos : recadrage carré sur le visage puis exports
 * AVIF, WebP et JPG en 1x (320 px) et 2x (640 px). Le médaillon rond est fait
 * en CSS. sharp ne recopie pas les métadonnées (EXIF, position GPS).
 * Source non publiée : Design/portrait-source.jpg (1808 × 3216).
 * Usage : node scripts/optimize-portrait.mjs
 */
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const input = 'Design/portrait-source.jpg';
const outDir = 'public/assets/portrait';
// Carré pleine largeur : toute la tête et le haut des épaules, sans le tatouage.
const crop = { left: 0, top: 80, width: 1808, height: 1808 };

await mkdir(outDir, { recursive: true });

for (const [suffix, size] of [['', 320], ['@2x', 640]]) {
	const base = () => sharp(input).rotate().extract(crop).resize(size, size);
	await base().avif({ quality: 55 }).toFile(`${outDir}/portrait${suffix}.avif`);
	await base().webp({ quality: 78 }).toFile(`${outDir}/portrait${suffix}.webp`);
	await base().jpeg({ quality: 80, mozjpeg: true }).toFile(`${outDir}/portrait${suffix}.jpg`);
}
console.log('Portrait exporté dans', outDir);
