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
const OPENING = 'Manage your stablecoin portfolio with your AI agent. Your agent prepares the changes; you sign them with your own wallet in Brava.';
// Each directory's limit lives here, not in the markdown, so a file cannot raise its own limit. A field's marker must
// repeat the same number. openai.md takes the long description at OpenAI's 4,000.
const LIMITS = {
  name: 30,
  subtitle: 30,
  'short-description': 200,
  'registry-description': 100,
  'long-description': 2000,
  category: 30,
  'testing-instructions': 2000,
};
const limitOf = (file, name) =>
  name.startsWith('example-prompt-') ? 200 : file === 'listing/openai.md' && name === 'long-description' ? 4000 : LIMITS[name];
// Fields each form must carry.
const REQUIRED = {
  'listing/copy.md': ['name', 'subtitle', 'short-description', 'registry-description', 'long-description', 'category'],
  'listing/xai.md': ['name', 'short-description', 'testing-instructions'],
  'listing/openai.md': ['name', 'subtitle', 'long-description'],
};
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
    const pinned = limitOf(file, name);
    if (pinned === undefined) fail(`${file}: field "${name}" has no limit in check.mjs`);
    else if (pinned !== Number(max)) fail(`${file}: "${name}" says max ${max}, the directory limit is ${pinned}`);
    if (value.trim().length === 0) fail(`${file}: "${name}" is empty`);
    const count = length(value);
    const ok = count === Number(written) && count <= Number(max);
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${file} ${name}: ${count} characters (written ${written}, max ${max})`);
    if (count !== Number(written)) fail(`${file}: "${name}" has ${count} characters, the file says ${written}`);
    if (count > Number(max)) fail(`${file}: "${name}" has ${count} characters, over its limit of ${max}`);
    fields.set(name, value);
  }
  const markers = (text.match(/<!-- field:/g) ?? []).length;
  if (markers !== fields.size) fail(`${file}: ${markers - fields.size} field marker(s) are not followed by a text box and a count`);
  for (const name of REQUIRED[file] ?? []) if (!fields.has(name)) fail(`${file}: missing field "${name}"`);
  return { text, fields };
}

const copy = fieldsOf('listing/copy.md');
const need = (fields, file, name) => {
  if (!fields.has(name)) fail(`${file}: missing field "${name}"`);
  return fields.get(name) ?? '';
};

// The listing rules.
if (need(copy.fields, 'listing/copy.md', 'category') !== 'Finance') fail('category must be Finance');
if (!/\| Category \| Finance \|/.test(read('listing/openai.md'))) fail('listing/openai.md: the Category row must say Finance');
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

// Everything a directory or a reader of this public repository sees.
const PUBLIC = ['README.md', 'llms-install.md', 'assets/README.md', 'listing/README.md', 'listing/sources.md',
  'listing/copy.md', 'listing/xai.md', 'listing/openai.md', 'server.json', 'gemini-extension.json',
  '.claude-plugin/plugin.json', '.claude-plugin/marketplace.json', '.cursor-plugin/plugin.json'];
for (const file of PUBLIC) {
  const match = read(file).match(PRIVATE);
  if (match) fail(`${file}: contains a private word (${match[0]})`);
}

// Every link to the Brava website or app says which directory sent the visitor (listing/sources.md).
const SOURCES_TABLE = /<!-- sources:start -->\n([\s\S]*?)\n<!-- sources:end -->/;
const MEDIUM = 'mcp-listing';
const PLACEHOLDER = '<source>';
const PLACEHOLDER_TOKEN = 'SOURCE-PLACEHOLDER';
const sourcesTable = read('listing/sources.md').match(SOURCES_TABLE);
if (!sourcesTable) fail('listing/sources.md: the sources table is missing its start or end marker');
const sources = new Set();
const sourceOfFile = new Map();
for (const row of (sourcesTable?.[1] ?? '').split('\n').slice(2)) {
  const cells = row.split('|').slice(1, -1).map((cell) => cell.trim());
  const source = cells[1]?.match(/^`([a-z0-9-]+)`$/)?.[1];
  if (cells.length !== 3 || !source) {
    fail(`listing/sources.md: a row is not "| Directory | \`source\` | Files |": ${row}`);
    continue;
  }
  if (sources.has(source)) fail(`listing/sources.md: source "${source}" appears twice`);
  sources.add(source);
  for (const file of cells[2].matchAll(/`([^`]+)`/g)) {
    if (sourceOfFile.has(file[1])) fail(`listing/sources.md: ${file[1]} is in two rows`);
    if (!PUBLIC.includes(file[1])) fail(`listing/sources.md: ${file[1]} is not a public file the check reads`);
    sourceOfFile.set(file[1], source);
  }
}
// A Brava web address in any public file; the domain must not run on into another one (brava.finance.example).
// Any host on brava.finance in any letter case, except the MCP server itself (its address stays untagged).
const BRAVA_LINK = /https?:\/\/(?!mcp\.)(?:[a-z0-9-]+\.)*brava\.finance(?![\w.-]*\w)[^\s)"'<>`\]]*/gi;
const UNTAGGED = /^https?:\/\/[^/]+\/(?:legal\/|contact\/?(?:[?#]|$))/i;
for (const file of PUBLIC) {
  // copy.md and sources.md write the placeholder, whose angle brackets end a link everywhere else.
  const usesPlaceholder = file === 'listing/copy.md' || file === 'listing/sources.md';
  const text = usesPlaceholder ? read(file).replaceAll(PLACEHOLDER, PLACEHOLDER_TOKEN) : read(file);
  for (const [link] of text.matchAll(BRAVA_LINK)) {
    const address = link.replaceAll('&amp;', '&').replace(/[.,;:!?*_]+$/, '');
    if (UNTAGGED.test(address)) continue;
    const query = new URLSearchParams(address.split('#')[0].split('?')[1] ?? '');
    const source = query.get('utm_source')?.replace(PLACEHOLDER_TOKEN, PLACEHOLDER) ?? null;
    // A file with no row in the table cannot say which directory shows it, so it carries no tagged link.
    const expected = usesPlaceholder ? PLACEHOLDER : sourceOfFile.get(file);
    if (expected === undefined) {
      fail(`${file}: ${address} is a Brava link, but listing/sources.md gives this file no source`);
      continue;
    }
    if (query.get('utm_medium') !== MEDIUM) fail(`${file}: ${address} has no utm_medium=${MEDIUM}`);
    if (source === null) fail(`${file}: ${address} has no utm_source`);
    else if (source !== expected) fail(`${file}: ${address} says utm_source=${source}, this file's source is ${expected}`);
  }
}

for (const file of ['assets/brava-logo.svg', 'assets/brava-mark.svg', 'assets/brava-logo-400.png', 'assets/brava-logo-512.png']) {
  if (!fs.existsSync(path.join(root, file))) fail(`missing ${file}`);
}
for (const [file, size] of [['assets/brava-logo-400.png', 400], ['assets/brava-logo-512.png', 512]]) {
  if (!fs.existsSync(path.join(root, file))) continue;
  const png = fs.readFileSync(path.join(root, file));
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!png.subarray(0, 8).equals(signature) || png.toString('ascii', 12, 16) !== 'IHDR') {
    fail(`${file} is not a PNG`);
    continue;
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== size || height !== size) fail(`${file} is ${width} x ${height}, expected ${size} x ${size}`);
}

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('\nThe listing kit is within every limit.');
