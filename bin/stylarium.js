#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const HELP = `Stylarium - an agent skill that creates a complete design system from one brief

Usage: npx stylarium [options]

  (no options)   Install for Claude Code, in ~/.claude/skills
  --agents       Install in ~/.agents/skills, for tools that read that folder
  --project      Install in the current project instead of your home folder
  --dir <path>   Install in another skills folder
  --force        Replace an installed copy that differs
  --help         Show this help
  --version      Show the version`;

function fail(message) {
  console.error(`stylarium: ${message}`);
  process.exit(1);
}

function files(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? files(full, base) : [path.relative(base, full)];
  }).sort();
}

function same(a, b) {
  const list = files(a);
  return list.join('\n') === files(b).join('\n') &&
    list.every((f) => fs.readFileSync(path.join(a, f)).equals(fs.readFileSync(path.join(b, f))));
}

const opts = { force: false, agents: false, project: false, dir: null };
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--help' || arg === '-h') { console.log(HELP); process.exit(0); }
  else if (arg === '--version' || arg === '-v') { console.log(require('../package.json').version); process.exit(0); }
  else if (arg === '--force' || arg === '--agents' || arg === '--project') opts[arg.slice(2)] = true;
  else if (arg === '--dir') {
    opts.dir = args[++i];
    if (!opts.dir || opts.dir.startsWith('--')) fail('--dir needs a folder');
  } else fail(`unknown option ${arg}. Run with --help to see the options.`);
}
if (opts.dir && (opts.agents || opts.project)) fail('use --dir on its own, without --agents or --project');

const source = path.join(__dirname, '..', 'skills', 'stylarium');
const root = opts.dir
  ? path.resolve(opts.dir)
  : path.join(opts.project ? process.cwd() : os.homedir(), opts.agents ? '.agents' : '.claude', 'skills');
const target = path.join(root, 'stylarium');

try {
  const existing = fs.lstatSync(target, { throwIfNoEntry: false });
  if (existing) {
    if (!existing.isDirectory()) fail(`${target} is a link or a file, so it was left alone.`);
    if (same(source, target)) { console.log(`Already up to date: ${target}`); process.exit(0); }
    if (!opts.force) fail(`${target} already exists and is different. Run again with --force to replace it.`);
    fs.rmSync(target, { recursive: true });
  }
  fs.mkdirSync(root, { recursive: true });
  fs.cpSync(source, target, { recursive: true });
} catch (error) {
  fail(error.message);
}
console.log(`Installed: ${target}\nNext: open your coding agent and ask "Create a design system for my product".`);
