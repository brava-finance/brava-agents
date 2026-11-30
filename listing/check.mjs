#!/usr/bin/env node
// Checks the listing kit (listing/*.md) without any dependency.
//
// Every field is written as:
//
//   <!-- field: <name> | max: <limit> -->
//   ```text
//   <the text>
//   ```
//   **Characters: <count>**
//
// The check fails when a written count differs from the real one, when a field is longer than its limit, or when
// one of the listing rules below is broken. It prints one line per field.
//
// Usage: node listing/check.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const FIELD = /<!-- field: ([a-z0-9-]+) \| max: (\d+) -->\n```text\n([\s\S]*?)\n```\n\*\*Characters: (\d+)\*\*/g;
const OPENING = 'Your agent prepares; you sign every change with your own wallet in Brava.';
// Words that must never reach a public listing: internal tickets and hosts, and the per-person signing tool.
const PRIVATE = /BRV-\d+|linear\.app|staging|clickhouse|brava_target_sign|agent signing/i;

const problems = [];
const fail = (message) => problems.push(message);

/** Counts characters the way a form does: Unicode code points, not UTF-16 units. */
const length = (text) => [...text].length;

function fieldsOf(file) {
  const text = read(file);
  const fields = new Map();
  for (const match of text.matchAll(FIELD)) {
    const [, name, max, value, written] = match;
    if (fields.has(name)) fail(`${file}: field "${name}" appears twice`);
    const count = length(value);
    const ok = count === Number(written) && count <= Number(max);
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} ${name}: ${count} characters (written ${written}, max ${max})`);
    if (count !== Number(written)) fail(`${file}: "${name}" has ${count} characters, the file says ${written}`);
    if (count > Number(max)) fail(`${file}: "${name}" has ${count} characters, over its limit of ${max}`);
    fields.set(name, value);
  }
  const markers = (text.match(/<!-- field:/g) ?? []).length;
  if (markers !== fields.size) fail(`${file}: ${markers - fields.size} field marker(s) are not followed by a text box and a count`);
  if (PRIVATE.test(text)) fail(`${file}: contains a private word (${text.match(PRIVATE)[0]})`);
  return { text, fields };
}

const copy = fieldsOf('listing/copy.md');
const need = (fields, file, name) => {
  if (!fields.has(name)) fail(`${file}: missing field "${name}"`);
  return fields.get(name) ?? '';
};

// The listing rules.
if (/mcp$/i.test(need(copy.fields, 'listing/copy.md', 'name').trim())) fail('name must not end in "MCP" (OpenAI)');
for (const name of ['subtitle', 'short-description', 'category']) need(copy.fields, 'listing/copy.md', name);
const long = need(copy.fields, 'listing/copy.md', 'long-description');
if (!long.startsWith(OPENING)) fail(`long-description must open with: ${OPENING}`);
const prompts = [...copy.fields.keys()].filter((name) => name.startsWith('example-prompt-'));
if (prompts.length < 3) fail(`at least 3 example prompts are needed, found ${prompts.length}`);

const registry = need(copy.fields, 'listing/copy.md', 'registry-description');
for (const file of ['server.json', 'gemini-extension.json']) {
  const description = JSON.parse(read(file)).description;
  if (description !== registry) fail(`${file} description differs from registry-description in listing/copy.md`);
}

for (const file of ['listing/xai.md', 'listing/openai.md']) {
  const { text, fields } = fieldsOf(file);
  // A form field copied from copy.md must stay word for word the same.
  for (const [name, value] of fields) {
    if (copy.fields.has(name) && copy.fields.get(name) !== value) fail(`${file}: "${name}" differs from listing/copy.md`);
  }
  if (file === 'listing/openai.md') {
    const positive = (text.match(/^### Positive \d+:/gm) ?? []).length;
    const negative = (text.match(/^### Negative \d+:/gm) ?? []).length;
    console.log(`${positive === 5 && negative === 3 ? 'ok  ' : 'FAIL'} ${file} test cases: ${positive} positive, ${negative} negative`);
    if (positive !== 5 || negative !== 3) fail(`${file}: OpenAI asks for 5 positive and 3 negative test cases`);
  }
}

for (const file of ['assets/brava-logo.svg', 'assets/brava-mark.svg', 'assets/brava-logo-400.png', 'assets/brava-logo-512.png']) {
  if (!fs.existsSync(path.join(root, file))) fail(`missing ${file}`);
}
for (const [file, size] of [['assets/brava-logo-400.png', 400], ['assets/brava-logo-512.png', 512]]) {
  if (!fs.existsSync(path.join(root, file))) continue;
  const png = fs.readFileSync(path.join(root, file));
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== size || height !== size) fail(`${file} is ${width} x ${height}, expected ${size} x ${size}`);
}

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nThe listing kit is within every limit.');
