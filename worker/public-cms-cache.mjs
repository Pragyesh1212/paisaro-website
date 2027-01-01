// Only these published, read-only endpoints participate in the cache.
const SITE = 'https://paisaro.co.in';
export const FRESH_MS = 60_000;
export const MAX_AGE_MS = 60 * 60_000;
const MAX_BYTES = 2 * 1024 * 1024;
export const cacheableRoute = route => typeof route === 'string' &&
  /^(team|blogs)(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(route) &&
  (route.split('/')[1]?.length ?? 0) <= 250;
const keyFor = route => new Request(SITE + '/__paisaro-cache-v1/' + route);
const validRecord = (row, kind, slug) => row && typeof row === 'object' &&
  !Array.isArray(row) && typeof row.slug === 'string' &&
  cacheableRoute(kind + '/' + row.slug) &&
  (!slug || row.slug === slug) &&
  typeof row[kind === 'team' ? 'fullName' : 'title'] === 'string' &&
  !!row[kind === 'team' ? 'fullName' : 'title'].trim();
export function validCachedData(route, data) {
  if (!cacheableRoute(route)) return false;
  const [kind, slug] = route.split('/');
  return slug ? validRecord(data, kind, slug) :
    Array.isArray(data) && data.every(row => validRecord(row, kind));
}
async function remove(cache, route) {
  try { await cache.delete(keyFor(route)); } catch { /* cache failure must not block origin */ }
}
async function read(cache, route, now) {
  try {
    const response = await cache.match(keyFor(route));
    if (!response || !response.ok) return null;
    const value = await response.json();
    const age = now() - value.savedAt;
    return Number.isFinite(age) && age >= 0 && age < MAX_AGE_MS &&
      validCachedData(route, value.data) ? value : null;
  } catch { return null; }
}
async function write(cache, route, data, now) {
  try {
    const body = JSON.stringify({savedAt:now(),data});
    if (new TextEncoder().encode(body).length > MAX_BYTES) {
      await remove(cache, route); return;
    }
    await cache.put(keyFor(route), new Response(body, {
      headers: {'Content-Type':'application/json','Cache-Control':'public, max-age=3600'},
    }));
  } catch { await remove(cache, route); }
}
// Fresh cache hits avoid Render. Otherwise check the live API first;
// use a bounded last-known published snapshot only for a temporary failure.
export async function cachedCms(route, load, cache, now=Date.now) {
  if (!cacheableRoute(route)) return load(route, 55_000);
  const cached = cache ? await read(cache, route, now) : null;
  if (cached && now() - cached.savedAt < FRESH_MS)
    return {status:200,data:cached.data,cacheState:'HIT'};
  const result = await load(route, cached ? 8_000 : 55_000);
  if (result.status === 200 && validCachedData(route,result.data)) {
    if (cache) {
      // A successful directory refresh can also invalidate known removed profiles/articles.
      if (cached && !route.includes('/')) {
        const slugs = new Set(result.data.map(row=>row.slug));
        await Promise.all(cached.data.filter(row=>!slugs.has(row.slug))
          .map(row=>remove(cache,route+'/'+row.slug)));
      }
      await write(cache,route,result.data,now);
    }
    return {...result,cacheState:'LIVE'};
  }
  if (result.status === 503 && result.temporary === true && cached &&
      now() - cached.savedAt < MAX_AGE_MS)
    return {status:200,data:cached.data,cacheState:'STALE'};
  // A definitive removal, access denial or invalid result must not reuse old content.
  if (cache && (result.status !== 503 || result.temporary !== true)) {
    await remove(cache,route);
    if (result.status === 404 && cached && route.includes('/'))
      await remove(cache,route.split('/')[0]);
  }
  return result.status === 200 ? {status:503,cacheState:'MISS'} : {...result,cacheState:'MISS'};
}
