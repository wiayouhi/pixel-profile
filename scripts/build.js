const fs = require('fs');
const P = require('../docs/render.js');
const c = require('../docs/config.json');

const api = async (u, o = {}) => {
  const res = await fetch(u, {
    ...o,
    headers: {
      'User-Agent': 'profile-studio-v2',
      ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` })
    }
  });
  if (!res.ok) throw new Error(res.status + ' ' + u);
  return res.json();
};

(async () => {
  const base = `https://api.github.com/users/${c.user}`;
  const user = await api(base);
  const repos = [];
  for (let p = 1; ; p++) {
    const b = await api(`${base}/repos?per_page=100&page=${p}`);
    repos.push(...b);
    if (b.length < 100) break;
  }
  const q = await api('https://api.github.com/graphql', {
    method: 'POST',
    body: JSON.stringify({
      query: 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}',
      variables: { u: c.user }
    })
  });
  const weeks = q.data.user.contributionsCollection.contributionCalendar.weeks.map(w =>
    w.contributionDays.map(d => d.contributionCount)
  );

  const D = P.toData(user, repos, weeks);
  D.discord = await P.discord(c.discord).catch(() => null);

  fs.mkdirSync('assets', { recursive: true });
  const active = (c.widgets || []).filter(n => !!P.widgets[n]);
  const plan = Array.isArray(c.rowPlan) && c.rowPlan.length
    ? c.rowPlan
    : P.generateRowPlan(active.length, c.layout || (c.columns === 2 ? '2col' : '1col'));
  const rows = P.groupRows(active, plan);
  const t = P.THEMES[c.theme] || P.THEMES.mono;
  const svgH = s => { const m = s.match(/viewBox="0 0 900 (\d+(?:\.\d+)?)"/); return m ? parseFloat(m[1]) : 220; };

  rows.forEach(row => {
    const rendered = row.map(n => ({ n, svg: P.widgets[n](c, D) }));
    const targetH = row.length === 2 ? Math.max(...rendered.map(x => svgH(x.svg))) : 0;
    rendered.forEach(({ n, svg }) => {
      const outSvg = targetH ? P.matchSvgHeight(svg, targetH, t) : svg;
      fs.writeFileSync(`assets/${n}.svg`, outSvg);
    });
  });

  // Use the exact same balanced row-by-row Markdown generator as the web editor
  const md = P.generateMarkdown({ ...c, widgets: active }, { baseUrl: './assets' }) + '\n';
  const out = (process.env.GITHUB_REPOSITORY || '').toLowerCase() === `${c.user}/${c.user}`.toLowerCase()
    ? 'README.md'
    : 'PROFILE.md';
  fs.writeFileSync(out, md);
  console.log(`Built ${active.length} SVG widgets -> ${out}`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
