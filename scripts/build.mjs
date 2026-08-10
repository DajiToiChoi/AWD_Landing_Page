import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');
const excluded = new Set([
  '.git',
  '.wrangler',
  'dist',
  'node_modules',
  'scripts',
  'Ảnh web',
  'Logo & contact',
  'AWD Việt Nam - Giới thiệu công ty 2026.6.pdf',
  '1786331292134_39172634574721319_1510602381382678618_bf330c12ecdaeb274a8c686c76b2963c.jpg',
  '1786347889410_5738429143030134542_g7488350657384486471_269d2f8a58df085939e8bbc49caf5d08.jpg',
  '1786347890284_5738429143030134542_g7488350657384486471_3f7268ef8d168142ca51e6ffda374b10.jpg',
  '1786347902755_5738429143030134542_g7488350657384486471_de533cb1004aa7595d010793148a33f8.jpg'
]);

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });

for (const entry of readdirSync(root)) {
  if (!excluded.has(entry)) {
    cpSync(join(root, entry), join(output, entry), { recursive: true });
  }
}

if (!existsSync(join(output, 'index.html'))) {
  throw new Error('Build failed: index.html was not copied to dist.');
}

console.log('Built static site to dist.');
