#!/usr/bin/env node
/**
 * Helper to prepare/sync a slim `ai-studio` branch under Google AI Studio Build's
 * 1,000-file workspace import cap while keeping all game PNG assets intact on `main`.
 *
 * Keeps `src/assets/logo.png` (the only static ES import into `src/assets/`) and removes
 * Vite `import.meta.glob`-loaded PNG directories on the `ai-studio` branch only so
 * `tsc && vite build` continues to pass cleanly with graceful UI fallbacks.
 *
 * Usage:
 *   node scripts/sync-ai-studio-branch.mjs          # Dry-run: preview file counts & commands
 *   node scripts/sync-ai-studio-branch.mjs --apply  # Switch to/reset `ai-studio` and stage removals (no commit/push)
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const REPO_ROOT = process.cwd();
const APPLY = process.argv.includes('--apply');
const TARGET_BRANCH = 'ai-studio';

const SLIM_REMOVE_DIRS = [
  'src/assets/characters',
  'src/assets/echoes',
  'src/assets/weapons',
  'src/assets/sonata',
  'src/assets/gameicons',
  'src/assets/roles',
  'src/assets/forte',
  'src/assets/splashes',
  'public/assets/aistudio',
];

const KEEP_ROOT_ASSETS = new Set(['logo.png']);

function git(args) {
  return execFileSync('git', args, { cwd: REPO_ROOT, encoding: 'utf8' }).trim();
}

function listWorkspaceFiles() {
  const excluded = new Set(['node_modules', '.git', 'dist']);
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = path.relative(REPO_ROOT, full).replace(/\\/g, '/');
      if (excluded.has(rel.split('/')[0])) continue;
      if (entry.isDirectory()) walk(full);
      else files.push(rel);
    }
  };
  walk(REPO_ROOT);
  return files;
}

function isSlimmedAsset(relPath) {
  for (const dir of SLIM_REMOVE_DIRS) {
    if (relPath === dir || relPath.startsWith(`${dir}/`)) return true;
  }
  if (/^src\/assets\/[^/]+$/.test(relPath)) {
    const basename = path.basename(relPath);
    if (!KEEP_ROOT_ASSETS.has(basename)) return true;
  }
  return false;
}

function main() {
  const currentBranch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  const allFiles = listWorkspaceFiles();
  const toRemove = allFiles.filter(isSlimmedAsset);
  const remaining = allFiles.length - toRemove.length;

  console.log(`Current branch: ${currentBranch}`);
  console.log(`Total files (excl. node_modules, .git, dist): ${allFiles.length}`);
  console.log(`Files removed on '${TARGET_BRANCH}': ${toRemove.length}`);
  console.log(`Projected '${TARGET_BRANCH}' file count: ${remaining} (AI Studio cap: 1,000)\n`);

  if (!APPLY) {
    console.log('Dry-run only (no git changes made).');
    console.log('\nTo create/update the slim branch safely after committing your work on main:');
    console.log(`  1. git checkout -B ${TARGET_BRANCH} main`);
    console.log(`  2. node scripts/sync-ai-studio-branch.mjs --apply`);
    console.log(`  3. npm run build   # verify Vite builds cleanly with src/assets/logo.png kept`);
    console.log(`  4. git commit -m "chore: strip heavy game PNGs for ai-studio branch"`);
    console.log(`  5. git push -u origin ${TARGET_BRANCH} --force-with-lease`);
    console.log(`  6. git checkout main`);
    return;
  }

  if (currentBranch !== TARGET_BRANCH) {
    console.error(
      `Refusing to run --apply on branch '${currentBranch}'. Switch to '${TARGET_BRANCH}' first:\n  git checkout -B ${TARGET_BRANCH} main`,
    );
    process.exit(1);
  }

  const existingDirs = SLIM_REMOVE_DIRS.filter((d) => fs.existsSync(path.join(REPO_ROOT, d)));
  const rootAssetsToDrop = fs
    .readdirSync(path.join(REPO_ROOT, 'src', 'assets'), { withFileTypes: true })
    .filter((e) => e.isFile() && !KEEP_ROOT_ASSETS.has(e.name))
    .map((e) => `src/assets/${e.name}`);

  const targets = [...existingDirs, ...rootAssetsToDrop];
  if (targets.length === 0) {
    console.log('Nothing to remove; branch is already slim.');
    return;
  }

  // Use git rm -r --ignore-unmatch so tracked files are staged for deletion on ai-studio only
  git(['rm', '-r', '--ignore-unmatch', ...targets]);
  for (const target of targets) {
    const abs = path.join(REPO_ROOT, target);
    if (fs.existsSync(abs)) {
      fs.rmSync(abs, { recursive: true, force: true });
    }
  }

  const afterCount = listWorkspaceFiles().length;
  console.log(`Removed ${targets.length} asset paths on '${TARGET_BRANCH}'.`);
  console.log(`Remaining files on '${TARGET_BRANCH}': ${afterCount}`);
  console.log('\nNext steps:');
  console.log('  npm run build');
  console.log(`  git commit -m "chore: strip heavy game PNGs for ${TARGET_BRANCH} branch"`);
  console.log(`  git push -u origin ${TARGET_BRANCH} --force-with-lease`);
}

main();
