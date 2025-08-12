import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const args = process.argv.slice(2);
if (args.length < 1) {
  console.error('Usage: ts-node src/index.ts <input.md> [output.html]');
  process.exit(1);
}
const input = resolve(args[0]);
const output = args[1] ? resolve(args[1]) : input.replace(/\.md$/, '.html');
const md = readFileSync(input, 'utf-8');
// very tiny markdown -> HTML converter (headers + paragraphs)
const html = md.split('\n\n').map(block => {
  if (block.startsWith('# ')) return `<h1>${block.slice(2).trim()}</h1>`;
  if (block.startsWith('## ')) return `<h2>${block.slice(3).trim()}</h2>`;
  return `<p>${block.replace(/\n/g, '<br/>')}</p>`;
}).join('\n');
writeFileSync(output, `<!doctype html><html><body>${html}</body></html>`);
console.log('Wrote', output);
