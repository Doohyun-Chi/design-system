/**
 * Declaration emit keeps the source's `.ts`/`.tsx` import paths and its CSS side-effect imports.
 * Point the paths at the emitted `.js` modules and drop the CSS imports, so the types resolve in
 * any consumer (the CSS ships separately as `design-system/styles.css`).
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '../dist');

function* declarations(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* declarations(path);
    else if (entry.name.endsWith('.d.ts')) yield path;
  }
}

let count = 0;
for (const file of declarations(dist)) {
  const source = readFileSync(file, 'utf8');
  const fixed = source
    .replace(/^import ['"][^'"]+\.css['"];\n/gm, '')
    .replace(/(from\s+['"]\.{1,2}\/[^'"]+)\.tsx?(['"])/g, '$1.js$2');
  if (fixed !== source) {
    writeFileSync(file, fixed);
    count++;
  }
}
console.log(`✓ fixed import paths in ${count} declaration files`);
