// One palette and font stack for every generated image of the profile README.
// Change a color here and rebuild:  node scripts/build-static.mjs  (header + console)
// The stats cards pick it up on the next run of the GitHub Actions workflow.

export const THEME = {
  bg: '#07100b', // card background, near-black green
  panel: '#0c1a12', // title bars, empty tracks
  border: '#1d3b2a',
  green: '#3fb950', // main accent (GitHub's green)
  bright: '#7ee787', // highlights
  head: '#d9ffe0', // brightest glyphs and the name
  text: '#e6edf3',
  dim: '#8b949e',
  blue: '#79c0ff', // path in the terminal prompt
};

export const MONO =
  "ui-monospace, 'Cascadia Code', 'JetBrains Mono', 'SF Mono', Menlo, Consolas, 'DejaVu Sans Mono', 'Liberation Mono', 'Courier New', monospace";

export const SANS =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Small deterministic random generator, so rebuilding gives the same image.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const r1 = (n) => Math.round(n * 10) / 10;
export const r2 = (n) => Math.round(n * 100) / 100;
