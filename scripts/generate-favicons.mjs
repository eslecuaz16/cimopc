import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const logo = join(root, 'public', 'logo-cimopc.png');
const publicDir = join(root, 'public');

const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

/**
 * Logo completo dentro del cuadrado, sin recortar.
 * Fondo transparente → no hay bandas navy a los lados en la pestaña.
 */
async function faviconPipeline(size) {
  const padding = Math.max(2, Math.round(size * 0.08));
  const inner = size - padding * 2;

  return sharp(logo)
    .resize(inner, inner, { fit: 'contain', background: TRANSPARENT })
    .extend({
      top: padding,
      bottom: padding,
      left: padding,
      right: padding,
      background: TRANSPARENT,
    })
    .png();
}

const sizes = [
  { name: 'favicon-16.png', size: 16 },
  { name: 'favicon-32.png', size: 32 },
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
];

for (const { name, size } of sizes) {
  await (await faviconPipeline(size)).toFile(join(publicDir, name));
  console.log(`✓ ${name} (${size}×${size})`);
}

const png32 = await faviconPipeline(32);
await png32.toFile(join(publicDir, 'favicon.ico'));
console.log('✓ favicon.ico (32×32)');

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <circle cx="16" cy="15" r="11" fill="none" stroke="#B8963E" stroke-width="2"/>
  <circle cx="16" cy="15" r="5" fill="#B8963E" opacity="0.35"/>
  <text x="16" y="18" text-anchor="middle" fill="#B8963E" font-family="Georgia,serif" font-size="9" font-weight="bold">C</text>
</svg>`;
await writeFile(join(publicDir, 'favicon.svg'), svg);
console.log('✓ favicon.svg');
