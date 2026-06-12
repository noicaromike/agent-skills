#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// Parse --output flag
const args = process.argv.slice(2);
const outputFlag = args.indexOf("--output");
const outputDir =
  outputFlag !== -1 && args[outputFlag + 1]
    ? args[outputFlag + 1]
    : ".agent";

const targetDir = path.resolve(process.cwd(), outputDir);

// Skills bundled alongside this package
const SKILLS = ["architect", "imprint", "recover", "remember", "review"];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copySkill(skillName) {
  // Skills live next to package.json in the repo root
  const src = path.join(__dirname, "..", skillName, "SKILLS.md");
  const destFolder = path.join(targetDir, skillName);
  const dest = path.join(destFolder, "SKILLS.md");

  if (!fs.existsSync(src)) {
    console.warn(`  ⚠  Skill not found: ${src}`);
    return false;
  }

  ensureDir(destFolder);
  fs.copyFileSync(src, dest);
  return true;
}

// --- Run ---
console.log("\nagent-skills installer\n");
console.log(`Installing into: ${targetDir}\n`);

ensureDir(targetDir);

let installed = 0;
for (const skill of SKILLS) {
  const ok = copySkill(skill);
  if (ok) {
    console.log(`  ✓  ${skill}`);
    installed++;
  }
}

console.log(`\n${installed}/${SKILLS.length} skills installed.\n`);

if (installed === SKILLS.length) {
  console.log(`Done. Your ${outputDir}/ folder is ready:\n`);
  for (const skill of SKILLS) {
    console.log(`  ${outputDir}/${skill}/SKILLS.md`);
  }
  console.log(
    `\nInvoke any skill: /architect  /review  /imprint  /remember  /recover\n`
  );
} else {
  console.error(`\nSome skills failed. Try again: npx github:noicaromike/agent-skills\n`);
  process.exit(1);
}
