#!/usr/bin/env node
// Checks treasury/brava-treasury.mjs, the generated brava-treasury CLI.
//
// The CLI is written and tested in Brava's private monorepo (packages/treasury) and built there
// as one file. This repo only holds a copy, so a bot with Node and nothing else can download and
// run it. Never edit the copy by hand: the monorepo's `pnpm --filter @brava/treasury sync:public`
// writes it, and a workflow in the monorepo compares it with the committed build.
//
// What this script checks, with Node only (no install, no network):
//   1. the header: line 1 is the shebang, line 2 names the version, line 3 is `// sha256:<hex>`,
//      and that hash equals the SHA-256 of every byte after line 3 (a hand edit breaks it);
//   2. the file runs: `doctor` in an empty temporary folder exits 0 and prints a
//      `doctor.output.v1` answer with `ok: true` and the header's version;
//   3. the treasury team's other generated files (treasury.md, treasury/skills/**) match
//      treasury/manifest.json: every listed file exists with that SHA-256, every file under
//      treasury/skills/ is listed, and the manifest's tag is the one treasury.md clones.
//
//   node scripts/check-treasury.mjs    exit 1 on any failure, with the reason
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI_PATH = path.join(REPO_ROOT, 'treasury', 'brava-treasury.mjs');
const MANIFEST_PATH = path.join(REPO_ROOT, 'treasury', 'manifest.json');
const SKILLS_DIR = path.join(REPO_ROOT, 'treasury', 'skills');

function fail(reason) {
  process.stderr.write(`treasury/brava-treasury.mjs: ${reason}\n`);
  process.exit(1);
}

if (!fs.existsSync(CLI_PATH)) {
  fail('missing');
}
const bytes = fs.readFileSync(CLI_PATH);

/** Splits the first three lines from the body, on the raw bytes. */
function splitHeader(buffer) {
  const lines = [];
  let start = 0;
  for (let i = 0; i < 3; i += 1) {
    const end = buffer.indexOf(0x0a, start);
    if (end === -1) {
      fail('the header must have three lines');
    }
    lines.push(buffer.subarray(start, end).toString('utf8'));
    start = end + 1;
  }
  return { lines, body: buffer.subarray(start) };
}

const { lines, body } = splitHeader(bytes);
if (lines[0] !== '#!/usr/bin/env node') {
  fail('line 1 must be "#!/usr/bin/env node"');
}
const versionMatch = /^\/\/ brava-treasury (\S+?)\.? /.exec(lines[1]);
if (!versionMatch) {
  fail('line 2 must start with "// brava-treasury <version>"');
}
const version = versionMatch[1];
const expectedLine2 = `// brava-treasury ${version}. Generated from the Brava monorepo (packages/treasury) by pnpm generate; never edit by hand.`;
if (lines[1] !== expectedLine2) {
  fail(`line 2 must be exactly "${expectedLine2}"`);
}
const hashMatch = /^\/\/ sha256:([0-9a-f]{64})$/.exec(lines[2]);
if (!hashMatch) {
  fail('line 3 must be "// sha256:<64 hex characters>"');
}
const actualHash = createHash('sha256').update(body).digest('hex');
if (actualHash !== hashMatch[1]) {
  fail(
    `the body's SHA-256 is ${actualHash}, the header says ${hashMatch[1]}: the file was edited by hand. ` +
      'Regenerate it from the monorepo with `pnpm --filter @brava/treasury sync:public <this repo>`.'
  );
}

const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'brava-treasury-check-'));
try {
  const copy = path.join(folder, 'brava-treasury.mjs');
  fs.copyFileSync(CLI_PATH, copy);
  const result = spawnSync(process.execPath, [copy, 'doctor'], {
    cwd: folder,
    env: { PATH: process.env.PATH ?? '' },
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    fail(`doctor exited ${result.status}: ${result.stderr || result.stdout}`);
  }
  let answer;
  try {
    answer = JSON.parse(result.stdout);
  } catch {
    fail(`doctor did not print JSON: ${result.stdout}`);
  }
  if (answer.schema !== 'doctor.output.v1' || answer.ok !== true) {
    fail(`doctor answered ${result.stdout}`);
  }
  if (answer.version !== version) {
    fail(`doctor says version ${answer.version}, the header says ${version}`);
  }
  process.stdout.write(`treasury/brava-treasury.mjs ${version}: header hash ok, doctor ok (Node ${process.version})\n`);
  checkManifest();
} finally {
  fs.rmSync(folder, { recursive: true, force: true });
}

/** Checks treasury.md and treasury/skills/** against treasury/manifest.json (a hand edit breaks a hash). */
function checkManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    fail('treasury/manifest.json is missing');
  }
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch {
    fail('treasury/manifest.json is not JSON');
  }
  if (manifest.schema !== 'treasury-manifest.v1' || !Array.isArray(manifest.files)) {
    fail('treasury/manifest.json is not a treasury-manifest.v1 file');
  }
  const listed = new Set();
  for (const file of manifest.files) {
    const full = path.join(REPO_ROOT, file.path);
    if (!fs.existsSync(full)) {
      fail(`${file.path} is listed in the manifest but missing`);
    }
    const sha = createHash('sha256').update(fs.readFileSync(full)).digest('hex');
    if (sha !== file.sha256) {
      fail(
        `${file.path} differs from the manifest: it was edited by hand. ` +
          'Regenerate it from the monorepo with `pnpm --filter @brava/treasury sync:public <this repo>`.'
      );
    }
    listed.add(file.path);
  }
  for (const entry of fs.readdirSync(SKILLS_DIR, { recursive: true, withFileTypes: true })) {
    if (entry.isFile()) {
      const relative = path
        .relative(REPO_ROOT, path.join(entry.parentPath ?? entry.path, entry.name))
        .split(path.sep)
        .join('/');
      if (!listed.has(relative)) {
        fail(`${relative} is not in treasury/manifest.json: only the monorepo sync writes this folder`);
      }
    }
  }
  const install = fs.readFileSync(path.join(REPO_ROOT, 'treasury.md'), 'utf8');
  if (!install.includes(`--branch ${manifest.tag} `)) {
    fail(`treasury.md does not clone the manifest's tag ${manifest.tag}`);
  }
  process.stdout.write(`treasury.md and treasury/skills: ${listed.size} files match the manifest (tag ${manifest.tag})\n`);
}
