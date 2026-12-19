#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILL_NAME = 'mobile-screen-eval';
const SKILL_DIR = path.join(__dirname, '..', 'skills', SKILL_NAME);
// Our SKILL.md names its three layers this way. It tells our copy apart from someone else's
// skill that happens to have the same name.
const OURS = 'mobile platform accessibility from iOS HIG plus Material Design';

const args = process.argv.slice(2);
const isProject = args.includes('--project') || args.includes('-p');
const force = args.includes('--force');

console.log(`\n📦 mobile-screen-eval installer\n`);

if (!fs.existsSync(path.join(SKILL_DIR, 'SKILL.md'))) {
  console.error('❌ Skill files not found in package. Try reinstalling.');
  process.exit(1);
}

// Claude Code loads a skill only as a folder with a SKILL.md inside, so this copies the folder.
// A zipped .skill file in the skills folder is ignored. Nothing at the target is deleted.
function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

// Claude Code reads ~/.claude/skills/. Other agents read ~/.agents/skills/.
const base = isProject ? process.cwd() : os.homedir();
const targets = [
  path.join(base, '.agents', 'skills'),
  path.join(base, '.claude', 'skills'),
];

let anySuccess = false;

for (const targetDir of targets) {
  const dest = path.join(targetDir, SKILL_NAME);
  const existing = path.join(dest, 'SKILL.md');
  try {
    if (!force && fs.existsSync(existing) && !fs.readFileSync(existing, 'utf8').includes(OURS)) {
      console.warn(`⚠️  Skipped: ${dest} holds a different skill called "${SKILL_NAME}". Left it alone.`);
      console.warn(`   Run again with --force to replace it.`);
      continue;
    }
    copyDir(SKILL_DIR, dest);
    console.log(`✅ Installed to: ${dest}`);
    anySuccess = true;
  } catch (err) {
    console.warn(`⚠️  Could not install to ${targetDir}: ${err.message}`);
  }
}

if (!anySuccess) {
  console.error('❌ Installation failed. Try running with sudo or check folder permissions.');
  process.exit(1);
}

if (isProject) {
  console.log(`\n💡 Tip: commit .agents/skills/ and .claude/skills/ to share with your team.\n`);
}

console.log(`\n🚀 How to use:`);
console.log(`   In Claude Code, Claude.ai, or any Claude interface:`);
console.log(`   → Upload a mobile screen (PNG, Figma frame, or description)`);
console.log(`   → Say "run mobile-screen-eval on this screen"`);
console.log(`   → Claude runs Nielsen + WCAG + mobile a11y and produces a full report\n`);

console.log(`📖 Three evaluation layers:`);
console.log(`   1. Nielsen's 10 usability heuristics`);
console.log(`   2. WCAG 2.1 AA accessibility`);
console.log(`   3. iOS HIG + Material Design platform a11y\n`);

console.log(`🔄 To update later: npx mobile-screen-eval@latest\n`);
