// Аудит базы JVerse для GitHub Actions.
// Проверяет: битые ссылки на треки/обложки, дубли ID.
// Читает list_v2.json из корня репозитория.
const fs = require('fs');

function loadList() {
  let raw = fs.readFileSync('list_v2.json', 'utf8');
  if (raw.charCodeAt(0) === 0xFEFF) raw = raw.slice(1);
  return JSON.parse(raw);
}

function idOf(x) {
  return typeof x === 'object' && x !== null ? x.id : x;
}

async function head(url, tries = 4) {
  for (let t = 0; t < tries; t++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 25000);
      const r = await fetch(url, { method: 'HEAD', signal: ctrl.signal, redirect: 'follow' });
      clearTimeout(timer);
      if (r.status === 200) return { ok: true, status: 200 };
      if (r.status === 404) return { ok: false, status: 404 };
      // GitHub rate-limit (429) и прочие серверные сбои — переждать и повторить.
      if (r.status === 429 || r.status >= 500) {
        await new Promise(r => setTimeout(r, 2500 * (t + 1)));
        continue;
      }
      if (t === tries - 1) return { ok: false, status: r.status };
    } catch (e) {
      if (t === tries - 1) return { ok: false, status: 'ERR:' + (e.code || e.name || 'fetch') };
    }
    await new Promise(r => setTimeout(r, 800 * (t + 1)));
  }
  return { ok: false, status: 'unknown' };
}

async function pool(items, limit, worker) {
  let i = 0;
  const results = new Array(items.length);
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const idx = i++;
      if (idx >= items.length) return;
      results[idx] = await worker(items[idx], idx);
    }
  });
  await Promise.all(runners);
  return results;
}

(async () => {
  const started = Date.now();
  const j = loadList();
  const s = j.sources[0];
  const stor = s.tracksStorages;

  const tracks = [];
  const seen = new Map();
  const dupes = [];
  let totalDeclared = 0;
  for (let si = 0; si < stor.length; si++) {
    const tpl = stor[si].urlTemplate;
    const repo = (tpl.match(/jverse-\d+/) || ['?'])[0];
    for (const entry of stor[si].trackIds) {
      const id = String(idOf(entry));
      totalDeclared++;
      if (seen.has(id)) dupes.push({ id, first: seen.get(id), again: repo });
      else seen.set(id, repo);
      const url = 'https://' + tpl.replace('%%', encodeURIComponent(id));
      tracks.push({ id, repo, url });
    }
  }
  console.log('tracks declared:', totalDeclared, 'unique:', seen.size, 'dupes:', dupes.length);

  const trackResults = await pool(tracks, 6, async (t) => {
    const r = await head(t.url);
    return { ...t, ...r };
  });
  const trackFails = trackResults.filter(x => !x.ok);

  // coverUri может содержать шаблон %% (размер), который патчер подставляет на лету.
  // Формат — WxH (например "200x200").
  function resolveCover(u) {
    if (u.includes('%%')) {
      u = u.split('%%').join('200x200');
    }
    return u;
  }
  const covers = [];
  for (const [albumId, a] of Object.entries(s.albums)) {
    if (a && a.coverUri) {
      let u = String(a.coverUri);
      if (!/^https?:\/\//.test(u)) u = 'https://' + u;
      covers.push({ albumId, url: resolveCover(u) });
    }
  }
  const coverResults = await pool(covers, 4, async (c) => ({ ...c, ...(await head(c.url)) }));
  const coverFails = coverResults.filter(x => !x.ok);

  const lyrics = [];
  for (const [trackId, t] of Object.entries(s.tracks)) {
    const fc = t && t.__fckCensor;
    if (fc && fc.lyrics) {
      let u = String(fc.lyrics);
      if (!/^https?:\/\//.test(u)) u = 'https://' + u;
      lyrics.push({ trackId, url: u });
    }
  }
  const lyricResults = await pool(lyrics, 4, async (l) => ({ ...l, ...(await head(l.url)) }));
  const lyricFails = lyricResults.filter(x => !x.ok);

  // Обложки отдельных треков (track.coverUri) — треки без альбома.
  const trackCovers = [];
  for (const [trackId, t] of Object.entries(s.tracks)) {
    if (t && t.coverUri) {
      let u = resolveCover(String(t.coverUri));
      if (!/^https?:\/\//.test(u)) u = 'https://' + u;
      trackCovers.push({ trackId, url: u });
    }
  }
  const trackCoverResults = await pool(trackCovers, 4, async (c) => ({ ...c, ...(await head(c.url)) }));
  const trackCoverFails = trackCoverResults.filter(x => !x.ok);

  const report = {
    finishedAt: new Date().toISOString(),
    elapsedSec: Math.round((Date.now() - started) / 1000),
    tracks: {
      declared: totalDeclared,
      unique: seen.size,
      checked: tracks.length,
      ok: tracks.length - trackFails.length,
      failed: trackFails.length,
      duplicates: dupes.length,
      failures: trackFails.slice(0, 200).map(f => ({ id: f.id, repo: f.repo, status: f.status, url: f.url }))
    },
    covers: {
      checked: covers.length,
      ok: covers.length - coverFails.length,
      failed: coverFails.length,
      failures: coverFails.slice(0, 100)
    },
    lyrics: {
      checked: lyrics.length,
      ok: lyrics.length - lyricFails.length,
      failed: lyricFails.length,
      failures: lyricFails.slice(0, 100)
    },
    trackCovers: {
      checked: trackCovers.length,
      ok: trackCovers.length - trackCoverFails.length,
      failed: trackCoverFails.length,
      failures: trackCoverFails.slice(0, 100)
    }
  };

  fs.mkdirSync('audit', { recursive: true });
  fs.writeFileSync('audit/report.json', JSON.stringify(report, null, 2), 'utf8');

  const failed = trackFails.length + coverFails.length + lyricFails.length + trackCoverFails.length;
  console.log('DONE', JSON.stringify({
    tracksFailed: trackFails.length,
    coversFailed: coverFails.length,
    lyricsFailed: lyricFails.length,
    trackCoversFailed: trackCoverFails.length,
    dupes: dupes.length,
    elapsedSec: report.elapsedSec
  }));

  if (failed > 0 || dupes.length > 0) {
    console.error('AUDIT FAILED');
    process.exit(1);
  }
  console.log('AUDIT OK');
})();
