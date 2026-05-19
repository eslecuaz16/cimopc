import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(import.meta.url), '..', '..');

async function ensureDir(path) {
  await mkdir(path, { recursive: true });
}

async function createLogo() {
  const svg = `
    <svg width="116" height="140" xmlns="http://www.w3.org/2000/svg">
      <rect width="116" height="140" fill="#1B2B4B"/>
      <circle cx="58" cy="52" r="32" fill="none" stroke="#B8963E" stroke-width="4"/>
      <polygon points="58,32 66,56 50,56" fill="#B8963E"/>
      <text x="58" y="98" text-anchor="middle" fill="#B8963E" font-family="Georgia,serif" font-size="9" font-weight="bold">CIMOPC</text>
      <text x="58" y="112" text-anchor="middle" fill="#d4b060" font-family="Arial,sans-serif" font-size="5">CONFEDERACIÓN INTERNACIONAL</text>
      <text x="58" y="122" text-anchor="middle" fill="#d4b060" font-family="Arial,sans-serif" font-size="5">MOTOCICLISTAS OFICIALES</text>
    </svg>
  `;
  await sharp(Buffer.from(svg)).png().toFile(join(root, 'public', 'logo-cimopc.png'));
}

async function createOgImage() {
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#1B2B4B"/>
      <rect x="0" y="580" width="1200" height="50" fill="#B8963E"/>
      <text x="600" y="280" text-anchor="middle" fill="#B8963E" font-family="Georgia,serif" font-size="72" font-weight="bold">CIMOPC</text>
      <text x="600" y="340" text-anchor="middle" fill="#f7f5f0" font-family="Arial,sans-serif" font-size="24">Confederación Internacional de Motociclistas Oficiales</text>
      <text x="600" y="380" text-anchor="middle" fill="#d4b060" font-family="Arial,sans-serif" font-size="20" letter-spacing="8">FUERZA, LEALTAD Y DISCIPLINA</text>
    </svg>
  `;
  await sharp(Buffer.from(svg)).jpeg({ quality: 90 }).toFile(join(root, 'public', 'og-image.jpg'));
}

async function createHero() {
  const svg = `
    <svg width="1600" height="1200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#12213A"/>
          <stop offset="100%" style="stop-color:#2a3f6e"/>
        </linearGradient>
      </defs>
      <rect width="1600" height="1200" fill="url(#g)"/>
      <circle cx="400" cy="600" r="200" fill="none" stroke="#B8963E" stroke-width="2" opacity="0.2"/>
      <circle cx="1200" cy="400" r="300" fill="none" stroke="#B8963E" stroke-width="2" opacity="0.15"/>
    </svg>
  `;
  const outDir = join(root, 'src', 'assets', 'images');
  await ensureDir(outDir);
  await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile(join(outDir, 'hero.jpg'));

  for (const name of ['galeria-1', 'galeria-2', 'galeria-3', 'galeria-4', 'galeria-5', 'galeria-6']) {
    const idx = name.split('-')[1];
    const gSvg = `
      <svg width="800" height="${600 + Number(idx) * 80}" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="${600 + Number(idx) * 80}" fill="#${idx % 2 ? '2a3f6e' : '1B2B4B'}"/>
        <text x="400" y="50%" text-anchor="middle" fill="#B8963E" font-family="Georgia,serif" font-size="32">CIMOPC</text>
      </svg>
    `;
    await sharp(Buffer.from(gSvg)).jpeg({ quality: 80 }).toFile(join(outDir, `${name}.jpg`));
  }
}

await createLogo();
await createOgImage();
await createHero();
console.log('Placeholder images generated.');
