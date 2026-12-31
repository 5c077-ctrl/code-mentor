import fs from 'fs';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'src', 'data', 'courseVideos.json');
const PRUNE = process.argv.includes('--prune');
const CONCURRENCY = 12;

async function checkVideo(url) {
  const endpoint = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`;
  try {
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
    if (res.status !== 200) {
      return { ok: false, status: res.status };
    }
    const json = await res.json();
    return {
      ok: true,
      status: 200,
      title: json.title || '',
      channel: json.author_name || '',
    };
  } catch (err) {
    return { ok: false, status: err?.message || 'ERROR' };
  }
}

async function main() {
  if (!fs.existsSync(DATA_PATH)) {
    console.error(`Missing ${DATA_PATH}`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));
  const tasks = [];

  for (const [slug, langs] of Object.entries(data)) {
    for (const [lang, videos] of Object.entries(langs)) {
      if (!Array.isArray(videos)) continue;
      videos.forEach((video, idx) => {
        tasks.push({ slug, lang, idx, video });
      });
    }
  }

  console.log(`Checking ${tasks.length} YouTube links via oEmbed (concurrency=${CONCURRENCY})...`);

  let okCount = 0;
  let failCount = 0;
  const failures = [];

  for (let i = 0; i < tasks.length; i += CONCURRENCY) {
    const batch = tasks.slice(i, i + CONCURRENCY);
    const results = await Promise.all(batch.map((t) => checkVideo(t.video.url)));
    results.forEach((res, j) => {
      const t = batch[j];
      if (res.ok) {
        okCount++;
        if (res.title) t.video.title = res.title;
        if (res.channel) t.video.channel = res.channel;
        t.video.oembedStatus = 200;
        t.video.verifiedAt = new Date().toISOString().slice(0, 10);
      } else {
        failCount++;
        t.video.oembedStatus = res.status;
        failures.push({ slug: t.slug, lang: t.lang, url: t.video.url, status: res.status });
      }
    });
  }

  if (PRUNE) {
    for (const [slug, langs] of Object.entries(data)) {
      for (const [lang, videos] of Object.entries(langs)) {
        if (!Array.isArray(videos)) continue;
        langs[lang] = videos.filter((v) => v.oembedStatus === 200);
      }
    }
  }

  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2) + '\n', 'utf8');

  console.log(`Done: ${okCount} OK (200), ${failCount} failed.`);
  if (failures.length > 0) {
    console.log('Failures (first 20):');
    for (const f of failures.slice(0, 20)) {
      console.log(`  [${f.status}] ${f.slug} (${f.lang}): ${f.url}`);
    }
    if (!PRUNE) {
      console.log('Re-run with --prune to remove failing links from courseVideos.json.');
    }
  }
}

main();
