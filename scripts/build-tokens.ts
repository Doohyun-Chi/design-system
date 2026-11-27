import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildCss } from '../src/tokens/css.ts';

const out = resolve(dirname(fileURLToPath(import.meta.url)), '../src/styles/tokens.css');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, buildCss());
console.log(`✓ tokens written to ${out}`);
