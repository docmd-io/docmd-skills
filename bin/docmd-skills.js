#!/usr/bin/env node
// Thin CLI forwarder to @docmd/skills so standalone `npx docmd-skills` always
// stays in sync with the canonical skills bundled in the docmd monorepo.

import { runSkillsCommand } from '@docmd/skills';

const rawArgs = process.argv.slice(2);
const normalizedArgs = rawArgs.map((arg, idx) => {
  if (idx === 0 && arg === 'site') return 'user';
  if (idx === 0 && arg === 'rm') return 'remove';
  return arg;
});

runSkillsCommand(normalizedArgs, process.cwd())
  .then((code) => process.exit(code ?? 0))
  .catch((err) => {
    console.error(`docmd-skills: ${err?.message || err}`);
    process.exit(1);
  });
