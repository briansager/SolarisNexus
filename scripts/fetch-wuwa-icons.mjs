#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const OUTPUT_ROOT = path.join(REPO_ROOT, 'src', 'assets', 'characters');
const API_URL = 'https://wutheringwaves.fandom.com/api.php';

/** Shared Basic Attack weapon icons live in `src/assets/characters/normal attacks/`. */
const EXCLUDED_FILENAMES = new Set([
  'Skill_Broadblade.png',
  'Skill_Gauntlets.png',
  'Skill_Rectifier.png',
  'Skill_Sword.png',
  'Skill_Pistols.png',
]);

/** Already curated in `src/characterReferenceAssets.ts`; skipped unless `--only` or `--all` is passed. */
const CURATED_CHARACTERS = new Set(['Aemeath', 'Augusta', 'Galbrena', 'Hsin']);

/**
 * Character manifest matching `src/data.ts` rarities and folder naming.
 * `wikiTitle` is the base Fandom Wiki page title (we query `${wikiTitle}/Combat`).
 */
const CHARACTERS = [
  // 5-star characters
  { folder: 'Aemeath', rarity: '5star', wikiTitle: 'Aemeath' },
  { folder: 'Augusta', rarity: '5star', wikiTitle: 'Augusta' },
  { folder: 'Brant', rarity: '5star', wikiTitle: 'Brant' },
  { folder: 'Calcharo', rarity: '5star', wikiTitle: 'Calcharo' },
  { folder: 'Camellya', rarity: '5star', wikiTitle: 'Camellya' },
  { folder: 'Cantarella', rarity: '5star', wikiTitle: 'Cantarella' },
  { folder: 'Carlotta', rarity: '5star', wikiTitle: 'Carlotta' },
  { folder: 'Cartethyia', rarity: '5star', wikiTitle: 'Cartethyia' },
  { folder: 'Changli', rarity: '5star', wikiTitle: 'Changli' },
  { folder: 'Chisa', rarity: '5star', wikiTitle: 'Chisa' },
  { folder: 'Ciaccona', rarity: '5star', wikiTitle: 'Ciaccona' },
  { folder: 'Denia', rarity: '5star', wikiTitle: 'Denia' },
  { folder: 'Encore', rarity: '5star', wikiTitle: 'Encore' },
  { folder: 'Galbrena', rarity: '5star', wikiTitle: 'Galbrena' },
  { folder: 'Hiyuki', rarity: '5star', wikiTitle: 'Hiyuki' },
  { folder: 'Hsin', rarity: '5star', wikiTitle: 'Hsin' },
  { folder: 'Iuno', rarity: '5star', wikiTitle: 'Iuno' },
  { folder: 'Jianxin', rarity: '5star', wikiTitle: 'Jianxin' },
  { folder: 'Jingran', rarity: '5star', wikiTitle: 'Jingran' },
  { folder: 'Jinhsi', rarity: '5star', wikiTitle: 'Jinhsi' },
  { folder: 'Jiyan', rarity: '5star', wikiTitle: 'Jiyan' },
  { folder: 'Lily', rarity: '5star', wikiTitle: 'Lily' },
  { folder: 'Lingyang', rarity: '5star', wikiTitle: 'Lingyang' },
  { folder: 'Lucilla', rarity: '5star', wikiTitle: 'Lucilla' },
  { folder: 'Lucy', rarity: '5star', wikiTitle: 'Lucy' },
  { folder: 'Lupa', rarity: '5star', wikiTitle: 'Lupa' },
  { folder: 'Luuk Herssen', rarity: '5star', wikiTitle: 'Luuk Herssen' },
  { folder: 'Lynae', rarity: '5star', wikiTitle: 'Lynae' },
  { folder: 'Mornye', rarity: '5star', wikiTitle: 'Mornye' },
  { folder: 'Phoebe', rarity: '5star', wikiTitle: 'Phoebe' },
  { folder: 'Phrolova', rarity: '5star', wikiTitle: 'Phrolova' },
  { folder: 'Qingxiao', rarity: '5star', wikiTitle: 'Qingxiao' },
  { folder: 'Qiuyuan', rarity: '5star', wikiTitle: 'Qiuyuan' },
  { folder: 'Rebecca', rarity: '5star', wikiTitle: 'Rebecca' },
  { folder: 'Roccia', rarity: '5star', wikiTitle: 'Roccia' },
  { folder: 'Rover-Aero', rarity: '5star', wikiTitle: 'Rover-Aero' },
  { folder: 'Rover-Electro', rarity: '5star', wikiTitle: 'Rover-Electro' },
  { folder: 'Rover-Havoc', rarity: '5star', wikiTitle: 'Rover-Havoc' },
  { folder: 'Rover-Spectro', rarity: '5star', wikiTitle: 'Rover-Spectro' },
  { folder: 'Shorekeeper', rarity: '5star', wikiTitle: 'Shorekeeper' },
  { folder: 'Sigrika', rarity: '5star', wikiTitle: 'Sigrika' },
  { folder: 'Suisui', rarity: '5star', wikiTitle: 'Suisui' },
  { folder: 'Suoming', rarity: '5star', wikiTitle: 'Suoming' },
  { folder: 'Verina', rarity: '5star', wikiTitle: 'Verina' },
  { folder: 'Xiangli Yao', rarity: '5star', wikiTitle: 'Xiangli Yao' },
  { folder: 'Yangyang Xuanling', rarity: '5star', wikiTitle: 'Yangyang Xuanling' },
  { folder: 'Yinlin', rarity: '5star', wikiTitle: 'Yinlin' },
  { folder: 'Zani', rarity: '5star', wikiTitle: 'Zani' },
  { folder: 'Zhezhi', rarity: '5star', wikiTitle: 'Zhezhi' },

  // 4-star characters
  { folder: 'Aalto', rarity: '4star', wikiTitle: 'Aalto' },
  { folder: 'Baizhi', rarity: '4star', wikiTitle: 'Baizhi' },
  { folder: 'Buling', rarity: '4star', wikiTitle: 'Buling' },
  { folder: 'Chixia', rarity: '4star', wikiTitle: 'Chixia' },
  { folder: 'Danjin', rarity: '4star', wikiTitle: 'Danjin' },
  { folder: 'Lumi', rarity: '4star', wikiTitle: 'Lumi' },
  { folder: 'Mortefi', rarity: '4star', wikiTitle: 'Mortefi' },
  { folder: 'Sanhua', rarity: '4star', wikiTitle: 'Sanhua' },
  { folder: 'Taoqi', rarity: '4star', wikiTitle: 'Taoqi' },
  { folder: 'Yangyang', rarity: '4star', wikiTitle: 'Yangyang' },
  { folder: 'Youhu', rarity: '4star', wikiTitle: 'Youhu' },
  { folder: 'Yuanwu', rarity: '4star', wikiTitle: 'Yuanwu' },
];

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const REFERER = 'https://wutheringwaves.fandom.com/';

function parseArgs(argv) {
  const opts = {
    only: null,
    overwrite: false,
    all: false,
    delayMs: 250,
  };

  for (const arg of argv) {
    if (arg.startsWith('--only=')) {
      const raw = arg.slice('--only='.length);
      opts.only = raw
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === '--overwrite') {
      opts.overwrite = true;
    } else if (arg === '--all') {
      opts.all = true;
    } else if (arg.startsWith('--delay=')) {
      const val = Number(arg.slice('--delay='.length));
      if (!Number.isNaN(val) && val >= 0) opts.delayMs = val;
    }
  }
  return opts;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Referer: REFERER,
        },
      });
      if (res.ok) return res;
      if (res.status === 429 || res.status >= 500) {
        lastErr = new Error(`HTTP ${res.status} for ${url}`);
        await sleep(500 * attempt);
        continue;
      }
      throw new Error(`HTTP ${res.status} for ${url}`);
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await sleep(500 * attempt);
      }
    }
  }
  throw lastErr;
}

async function queryApi(params) {
  const search = new URLSearchParams({ format: 'json', ...params });
  const res = await fetchWithRetry(`${API_URL}?${search.toString()}`);
  return res.json();
}

/**
 * Fetch all image file titles referenced on `<wikiTitle>` and `<wikiTitle>/Combat`.
 * Handles MediaWiki `imcontinue` pagination.
 */
async function getCharacterIconTitles(wikiTitle) {
  const pageTitles = [wikiTitle, `${wikiTitle}/Combat`];
  const titles = [];
  let imcontinue = undefined;
  let foundAnyPage = false;

  while (true) {
    const params = {
      action: 'query',
      titles: pageTitles.join('|'),
      prop: 'images',
      imlimit: 'max',
      redirects: '1',
    };
    if (imcontinue) params.imcontinue = imcontinue;

    const data = await queryApi(params);
    const pages = data?.query?.pages ?? {};
    const pageList = Object.values(pages);

    for (const page of pageList) {
      if ('missing' in page) continue;
      foundAnyPage = true;
      for (const img of page.images ?? []) {
        if (typeof img.title === 'string' && /^File:(Skill |Sequence Node ).+\.png$/i.test(img.title)) {
          titles.push(img.title);
        }
      }
    }

    if (data?.continue?.imcontinue) {
      imcontinue = data.continue.imcontinue;
    } else {
      break;
    }
  }

  return { pageTitle: wikiTitle, pageMissing: !foundAnyPage, titles: [...new Set(titles)] };
}

/**
 * Resolve `File:...` titles to `{ title, url, filename }` using `prop=imageinfo`.
 */
async function resolveImageUrls(fileTitles) {
  const results = [];
  const CHUNK_SIZE = 50;

  for (let i = 0; i < fileTitles.length; i += CHUNK_SIZE) {
    const chunk = fileTitles.slice(i, i + CHUNK_SIZE);
    const data = await queryApi({
      action: 'query',
      titles: chunk.join('|'),
      prop: 'imageinfo',
      iiprop: 'url',
    });

    const pages = Object.values(data?.query?.pages ?? {});
    for (const page of pages) {
      const url = page?.imageinfo?.[0]?.url;
      if (!url) continue;
      const filename = extractEncodedFilename(url, page.title);
      if (EXCLUDED_FILENAMES.has(filename)) continue;
      results.push({ title: page.title, url, filename });
    }
  }

  results.sort((a, b) => a.filename.localeCompare(b.filename));
  return results;
}

/**
 * Extract the exact Fandom URL-encoded filename (preserving `%27`, `%2C`, etc.)
 * to match the conventions in `src/characterReferenceAssets.ts`.
 */
function extractEncodedFilename(url, fallbackTitle) {
  const match = url.match(/\/([^/]+?)\/revision\//);
  if (match) {
    return match[1];
  }
  const clean = fallbackTitle.replace(/^File:/i, '').replace(/ /g, '_');
  return clean.replace(/'/g, '%27').replace(/,/g, '%2C');
}

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function processCharacter(entry, opts) {
  const { folder, rarity, wikiTitle } = entry;
  const { pageTitle, pageMissing, titles } = await getCharacterIconTitles(wikiTitle);

  if (pageMissing && titles.length === 0) {
    return { entry, status: 'missing-page', pageTitle, total: 0, downloaded: 0, skipped: 0, files: [] };
  }

  const images = await resolveImageUrls(titles);
  if (images.length === 0) {
    return { entry, status: 'zero-icons', pageTitle, total: 0, downloaded: 0, skipped: 0, files: [] };
  }

  const targetDir = path.join(OUTPUT_ROOT, rarity, folder);
  await fs.mkdir(targetDir, { recursive: true });

  let downloaded = 0;
  let skipped = 0;
  const files = [];

  for (const img of images) {
    const destPath = path.join(targetDir, img.filename);
    if (!opts.overwrite && (await fileExists(destPath))) {
      skipped++;
      files.push(img.filename);
      continue;
    }

    const downloadUrl = new URL(img.url);
    downloadUrl.searchParams.set('format', 'original');
    const res = await fetchWithRetry(downloadUrl.toString());
    const buffer = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(destPath, buffer);
    downloaded++;
    files.push(img.filename);
  }

  return { entry, status: 'ok', pageTitle, total: images.length, downloaded, skipped, files };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  let targets = CHARACTERS;
  if (opts.only && opts.only.length > 0) {
    const onlySet = new Set(opts.only);
    targets = CHARACTERS.filter(
      (c) => onlySet.has(c.folder.toLowerCase()) || onlySet.has(c.wikiTitle.toLowerCase()),
    );
    const matched = new Set(targets.flatMap((c) => [c.folder.toLowerCase(), c.wikiTitle.toLowerCase()]));
    const unmatched = opts.only.filter((name) => !matched.has(name));
    if (unmatched.length > 0) {
      console.warn(`Warning: unknown character(s) in --only: ${unmatched.join(', ')}`);
    }
  } else if (!opts.all) {
    targets = CHARACTERS.filter((c) => !CURATED_CHARACTERS.has(c.folder));
  }

  console.log(`Fetching Wuthering Waves icons for ${targets.length} character(s)...\n`);

  const issues = [];
  let totalDownloaded = 0;
  let totalSkipped = 0;

  for (let i = 0; i < targets.length; i++) {
    const entry = targets[i];
    try {
      const result = await processCharacter(entry, opts);
      if (result.status === 'ok') {
        totalDownloaded += result.downloaded;
        totalSkipped += result.skipped;
        console.log(
          `[OK]   ${entry.rarity}/${entry.folder} (${result.pageTitle}): ${result.total} icons (${result.downloaded} downloaded, ${result.skipped} existing)`,
        );
      } else {
        issues.push({ entry, reason: result.status, detail: result.pageTitle });
        console.log(`[WARN] ${entry.rarity}/${entry.folder} (${result.pageTitle}): 0 icons (${result.status})`);
      }
    } catch (err) {
      issues.push({ entry, reason: 'error', detail: err.message });
      console.error(`[ERR]  ${entry.rarity}/${entry.folder}: ${err.message}`);
    }

    if (i < targets.length - 1 && opts.delayMs > 0) {
      await sleep(opts.delayMs);
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Processed: ${targets.length} character(s)`);
  console.log(`Downloaded: ${totalDownloaded} new PNG(s), Skipped: ${totalSkipped} existing PNG(s)`);
  if (issues.length > 0) {
    console.log(`\nCharacters with 0 icons or errors (${issues.length}):`);
    for (const issue of issues) {
      console.log(`  - ${issue.entry.rarity}/${issue.entry.folder} [${issue.reason}]: ${issue.detail}`);
    }
  } else {
    console.log('All characters succeeded with icons!');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
