// Vercel function: /w/<widget>.svg?user=...&theme=...
const P = require('../docs/render.js');

async function github(user) {
  const headers = { 'User-Agent': 'pixel-profile' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const get = async (url, init) => {
    const r = await fetch(url, { headers, ...init });
    if (!r.ok) throw new Error(r.status);
    return r.json();
  };
  const base = `https://api.github.com/users/${user}`;
  const [profile, repos] = await Promise.all([get(base), get(`${base}/repos?per_page=100`)]);
  let weeks = [];
  if (process.env.GITHUB_TOKEN) {
    try {
      const q = await get('https://api.github.com/graphql', {
        method: 'POST',
        body: JSON.stringify({
          query: 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}',
          variables: { u: user }
        })
      });
      weeks = q.data.user.contributionsCollection.contributionCalendar.weeks
        .map(w => w.contributionDays.map(d => d.contributionCount));
    } catch {}
  }
  return P.toData(profile, repos, weeks);
}

module.exports = async (req, res) => {
  const q = new URLSearchParams(req.query);
  const name = q.get('name_');
  if (!name || !Object.hasOwn(P.widgets, name)) return res.status(404).send('Widget not found');

  const c = P.configFromQuery(q);
  let D = { githubAvailable: false, contributionsAvailable: false, repos: 0, stars: 0, followers: 0, weeks: [], langs: [], latest: [] };
  let ok = true;
  if (c.user) {
    try { D = await github(c.user); } catch { ok = false; }
  }
  const live = name === 'discord' || name === 'spotify';
  D.discord = c.discord && live ? await P.discord(c.discord).catch(() => null) : null;

  if (['hero', 'portrait', 'id_card'].includes(name) && !(await P.loadPhoto(c))) ok = false;

  let svg = P.widgets[name](c, D);
  const height = Math.min(1000, Number(q.get('h')) || 0);
  if (height) svg = P.matchSvgHeight(svg, height, P.THEMES[c.theme]);

  const age = !ok || live ? 60 : 3600;
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=${age}, s-maxage=${age}`);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).send(svg);
};
