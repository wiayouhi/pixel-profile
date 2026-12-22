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
  P.generateAssets({ ...c, widgets: active, rowPlan: plan }, D).forEach(({ name, svg }) => {
    fs.writeFileSync(`assets/${name}.svg`, svg);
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
