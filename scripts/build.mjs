import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'dist');
const excluded = new Set(['.git', 'dist', 'node_modules', 'scripts']);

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
