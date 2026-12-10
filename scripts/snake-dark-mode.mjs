#!/usr/bin/env node
// Gives the contribution snake from Platane/snk a second palette for dark mode, so a
// single image follows the viewer's theme. (The action only writes one palette per file.)
// The snake colors live in CSS variables (--ce, --c0..--c4, --cs, --cb) inside its <style>;
// this adds a prefers-color-scheme: dark override after them.
//
// Usage: node scripts/snake-dark-mode.mjs dist/snake.svg

import { readFileSync, writeFileSync } from 'node:fs';

const DARK = {
  '--cb': '#1b1f230a', // cell border
  '--cs': '#d9ffe0', // snake
  '--ce': '#161b22', // empty cell
  '--c0': '#161b22',
  '--c1': '#0e4429',
  '--c2': '#006d32',
  '--c3': '#26a641',
  '--c4': '#39d353',
};

const file = process.argv[2];
if (!file) {
  console.error('usage: node scripts/snake-dark-mode.mjs <snake.svg>');
  process.exit(1);
}

const svg = readFileSync(file, 'utf8');
if (svg.includes('prefers-color-scheme')) {
  console.log(`${file}: already has a dark palette`);
} else if (!svg.includes('--ce') || !svg.includes('</style>')) {
  // Unknown format (snk changed?): keep the light snake rather than break the run.
  console.warn(`${file}: color variables not found, left unchanged`);
} else {
  const vars = Object.entries(DARK)
    .map(([name, value]) => `${name}:${value}`)
    .join(';');
  writeFileSync(file, svg.replace('</style>', `@media (prefers-color-scheme:dark){:root{${vars}}}</style>`));
  console.log(`${file}: dark palette added`);
}
