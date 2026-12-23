// Live SVG API: GET /w/<widget>.svg?user=...&theme=... renders with the settings in the link.
import '../docs/render.js';
const P = globalThis.Pixel;

async function github(c, env) {
  const headers = { 'User-Agent': 'pixel-profile' };
  if (env.GITHUB_TOKEN) headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  const get = async (url, init) => {
    const r = await fetch(url, { headers, cf: { cacheTtl: 3600, cacheEverything: true }, ...init });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  };
  const base = `https://api.github.com/users/${c.user}`;
  const user = await get(base);
  const repos = await get(`${base}/repos?per_page=100`);
  let weeks = [];
  if (env.GITHUB_TOKEN) {
    try {
      const q = await get('https://api.github.com/graphql', {
        method: 'POST',
        body: JSON.stringify({
          query: 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}',
          variables: { u: c.user }
        })
      });
      weeks = q.data.user.contributionsCollection.contributionCalendar.weeks
        .map(w => w.contributionDays.map(d => d.contributionCount));
    } catch {}
  }
  return P.toData(user, repos, weeks);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const name = (url.pathname.match(/^\/w\/(\w+)\.svg$/) || [])[1];
    if (!name || !Object.hasOwn(P.widgets, name)) return new Response('Widget not found', { status: 404 });

    const cache = globalThis.caches?.default;
    const hit = cache && await cache.match(request);
    if (hit) return hit;

    const c = P.configFromQuery(url.searchParams);
    let D = { githubAvailable: false, contributionsAvailable: false, repos: 0, stars: 0, followers: 0, weeks: [], langs: [], latest: [] };
    let ok = true;
    if (c.user) {
      try { D = await github(c, env); } catch { ok = false; }
    }
    D.discord = c.discord && (name === 'discord' || name === 'spotify') ? await P.discord(c.discord).catch(() => null) : null;

    if (['hero', 'portrait', 'id_card'].includes(name) && !(await P.loadPhoto(c))) ok = false;

    let svg = P.widgets[name](c, D);
    const height = Math.min(1000, Number(url.searchParams.get('h')) || 0);
    if (height) svg = P.matchSvgHeight(svg, height, P.THEMES[c.theme]);

    const age = !ok ? 60 : name === 'discord' || name === 'spotify' ? 60 : 3600;
    const response = new Response(svg, {
      headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': `public, max-age=${age}, s-maxage=${age}`, 'Access-Control-Allow-Origin': '*' }
    });
    if (cache) ctx.waitUntil(cache.put(request, response.clone()));
    return response;
  }
};
