'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const bin = path.join(__dirname, '..', 'bin', 'stylarium.js');
const skill = path.join(__dirname, '..', 'skills', 'stylarium');

function setup(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'stylarium-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const run = (...args) => spawnSync(process.execPath, [bin, ...args], {
    cwd: home, encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home },
  });
  return { home, run };
}

test('installs the skill and its brief, then reports it is up to date', (t) => {
  const { home, run } = setup(t);
  assert.strictEqual(run().status, 0);
  const target = path.join(home, '.claude/skills/stylarium');
  for (const file of ['SKILL.md', 'LICENSE', 'references/brief.md']) {
    assert.deepStrictEqual(fs.readFileSync(path.join(target, file)), fs.readFileSync(path.join(skill, file)));
  }
  assert.match(run().stdout, /Already up to date/);
});

test('--agents, --project and --dir choose the folder', (t) => {
  const { home, run } = setup(t);
  assert.strictEqual(run('--agents').status, 0);
  assert.ok(fs.existsSync(path.join(home, '.agents/skills/stylarium/SKILL.md')));
  assert.strictEqual(run('--dir', 'custom').status, 0);
  assert.ok(fs.existsSync(path.join(home, 'custom/stylarium/SKILL.md')));
  assert.strictEqual(run('--project').status, 0);
});

test('keeps local edits unless --force is given', (t) => {
  const { home, run } = setup(t);
  run();
  const file = path.join(home, '.claude/skills/stylarium/SKILL.md');
  fs.writeFileSync(file, 'my edits');
  assert.strictEqual(run().status, 1);
  assert.strictEqual(fs.readFileSync(file, 'utf8'), 'my edits');
  assert.strictEqual(run('--force').status, 0);
  assert.notStrictEqual(fs.readFileSync(file, 'utf8'), 'my edits');
});

test('never replaces a symlink, even with --force', (t) => {
  const { home, run } = setup(t);
  const real = path.join(home, 'real');
  fs.mkdirSync(real);
  fs.mkdirSync(path.join(home, '.claude/skills'), { recursive: true });
  fs.symlinkSync(real, path.join(home, '.claude/skills/stylarium'), 'junction');
  assert.strictEqual(run('--force').status, 1);
  assert.ok(fs.existsSync(real));
});

test('rejects unknown options and a missing folder', (t) => {
  const { run } = setup(t);
  assert.strictEqual(run('--nope').status, 1);
  assert.strictEqual(run('--dir').status, 1);
  assert.strictEqual(run('--dir', 'x', '--project').status, 1);
});

test('the skill name matches its folder and its links resolve', () => {
  const text = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8');
  assert.match(text, /^---\nname: stylarium\n/);
  assert.ok(text.match(/^description: (.*)$/m)[1].length <= 1024);
  for (const [, link] of text.matchAll(/\]\((?!https?:)([^)]+)\)/g)) assert.ok(fs.existsSync(path.join(skill, link)), link);
});

test('the license travels with the skill', () => {
  const root = fs.readFileSync(path.join(__dirname, '..', 'LICENSE'), 'utf8');
  assert.strictEqual(fs.readFileSync(path.join(skill, 'LICENSE'), 'utf8'), root);
  assert.match(root, /LicenseRef-MITNC-1\.0/);
});
