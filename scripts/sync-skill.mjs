#!/usr/bin/env node
// Regenerates skills/brava/ from the Brava MCP server, or checks that it is still the same.
//
// The brava skill is written and tested inside the Brava MCP server. This repo only holds a copy,
// so plugins that bundle skills (Claude Code, Cursor, Gemini CLI) can ship it. Never edit the
// copy by hand: run this script instead.
//
//   node scripts/sync-skill.mjs           download the skill and write skills/brava/
//   node scripts/sync-skill.mjs --check   exit 1 when skills/brava/ differs from what the server publishes
//
// How the check works. The server publishes a manifest (/mcp/skills/manifest.json) with one
// digest per skill: the SHA-256 of the list `sha256sum` prints for its files (one line per file:
// the file's hex SHA-256, two spaces, its path), SKILL.md first, then the reference files in the
// server's registry order. The manifest does not list the files, so the script takes them from
// the reference list in SKILL.md (today in the same order) and refuses to write a copy whose
// digest differs from the published one. --check computes the same digest from the files on
// disk and compares the two.
//
// BRAVA_MCP_URL overrides the server address (default https://mcp.brava.finance). Needs Node 20
// or later (global fetch, recursive readdir); no dependencies.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKILL_ID = 'brava';
const SERVER = (process.env.BRAVA_MCP_URL ?? 'https://mcp.brava.finance').replace(/\/+$/, '');
const MANIFEST_URL = `${SERVER}/mcp/skills/manifest.json`;
const FETCH_TIMEOUT_MS = 30_000;
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILL_DIR = path.join(REPO_ROOT, 'skills', SKILL_ID);

/** The reference files SKILL.md lists, in its order: lines such as "- `references/history.md`: ...". */
function referencePaths(skillMd) {
  const paths = [];
  for (const line of skillMd.split('\n')) {
    const match = /^- `(references\/[a-z0-9-]+\.md)`/.exec(line);
    if (match && !paths.includes(match[1])) {
      paths.push(match[1]);
    }
  }
  return paths;
}

const sha256Hex = (text) => createHash('sha256').update(Buffer.from(text, 'utf8')).digest('hex');

/** The manifest digest of these files, given in serving order. */
function skillDigest(files) {
  const list = files.map((file) => `${sha256Hex(file.text)}  ${file.path}\n`).join('');
  return `sha256:${sha256Hex(list)}`;
}

async function fetchText(url) {
  let response;
  try {
    response = await fetch(url, {
      headers: { Accept: 'text/markdown, application/json' },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (error) {
    throw new Error(`could not reach ${url} (${error.message}); this is not drift, try again later`);
  }
  if (!response.ok) {
    throw new Error(`GET ${url} answered ${response.status}; this is not drift, try again later`);
  }
  return response.text();
}

async function publishedEntry() {
  const manifest = JSON.parse(await fetchText(MANIFEST_URL));
  const entry = manifest.skills?.find((skill) => skill.id === SKILL_ID);
  if (!entry) {
    throw new Error(`${MANIFEST_URL} lists no skill with id ${SKILL_ID}`);
  }
  return entry;
}

/** Every file under the skill folder, as paths relative to it. */
function filesOnDisk() {
  if (!fs.existsSync(SKILL_DIR)) {
    return [];
  }
  return fs
    .readdirSync(SKILL_DIR, { recursive: true })
    .filter((name) => fs.statSync(path.join(SKILL_DIR, name)).isFile())
    .map((name) => name.split(path.sep).join('/'))
    .sort();
}

async function write() {
  const entry = await publishedEntry();
  const skillMd = await fetchText(entry.url);
  const files = [{ path: 'SKILL.md', text: skillMd }];
  for (const reference of referencePaths(skillMd)) {
    files.push({ path: reference, text: await fetchText(new URL(reference, entry.url).href) });
  }
  const digest = skillDigest(files);
  if (digest !== entry.digest) {
    throw new Error(
      `the downloaded files give ${digest}, the manifest says ${entry.digest}: the server's file list ` +
        'no longer matches the reference files SKILL.md lists, so this script needs updating'
    );
  }
  const keep = new Set(files.map((file) => file.path));
  for (const stale of filesOnDisk().filter((name) => !keep.has(name))) {
    fs.rmSync(path.join(SKILL_DIR, stale));
  }
  for (const file of files) {
    const target = path.join(SKILL_DIR, file.path);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, file.text);
  }
  process.stdout.write(`skills/${SKILL_ID}: ${files.length} files written, ${digest}\n`);
}

async function check() {
  const entry = await publishedEntry();
  const skillMdPath = path.join(SKILL_DIR, 'SKILL.md');
  if (!fs.existsSync(skillMdPath)) {
    throw new Error(`skills/${SKILL_ID}/SKILL.md is missing`);
  }
  const skillMd = fs.readFileSync(skillMdPath, 'utf8');
  const listed = ['SKILL.md', ...referencePaths(skillMd)];
  const extra = filesOnDisk().filter((name) => !listed.includes(name));
  const missing = listed.filter((name) => !fs.existsSync(path.join(SKILL_DIR, name)));
  const files = listed
    .filter((name) => !missing.includes(name))
    .map((name) => ({ path: name, text: fs.readFileSync(path.join(SKILL_DIR, name), 'utf8') }));
  const digest = skillDigest(files);
  const problems = [
    ...missing.map((name) => `missing file: skills/${SKILL_ID}/${name}`),
    ...extra.map((name) => `file the server does not serve: skills/${SKILL_ID}/${name}`),
    ...(digest === entry.digest ? [] : [`digest on disk ${digest}, published ${entry.digest}`]),
  ];
  if (problems.length > 0) {
    process.stderr.write(
      `skills/${SKILL_ID} has drifted from ${MANIFEST_URL}:\n` +
        problems.map((problem) => `  - ${problem}\n`).join('') +
        'Run `node scripts/sync-skill.mjs` and commit the result. Never edit the copy by hand.\n'
    );
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`skills/${SKILL_ID} matches the published skill (${digest})\n`);
}

const mode = process.argv[2];
if (mode !== undefined && mode !== '--check') {
  process.stderr.write('usage: node scripts/sync-skill.mjs [--check]\n');
  process.exit(2);
}
(mode === '--check' ? check() : write()).catch((error) => {
  process.stderr.write(`sync-skill: ${error.message}\n`);
  process.exit(1);
});
