const fs = require('fs');
const P = require('./render.js');
const c = require('../docs/config.json');

const api = async (u, o = {}) => {
  const res = await fetch(u, {
    ...o,
    headers: {
      'User-Agent': 'profile-studio-v2',
      ...(o.body && { 'Content-Type': 'application/json' }),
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
  let weeks = [];
  try {
    const q = await api('https://api.github.com/graphql', {
      method: 'POST',
      body: JSON.stringify({
        query: 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}',
        variables: { u: c.user }
      })
    });
    const calendar = q.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) throw new Error('Contribution calendar unavailable');
    weeks = calendar.weeks.map(w => w.contributionDays.map(d => d.contributionCount));
  } catch (error) {
    console.warn('Contribution data unavailable:', error.message);
  }

  const D = P.toData(user, repos, weeks);
  D.discord = await P.discord(c.discord).catch(() => null);

  fs.mkdirSync('assets', { recursive: true });
  const active = (c.widgets || []).filter(n => !!P.widgets[n]);
  const plan = Array.isArray(c.rowPlan) && c.rowPlan.length
    ? c.rowPlan
    : P.generateRowPlan(active.length, c.layout || (c.columns === 2 ? '2col' : '1col'));
  const selected = P.generateAssets({ ...c, widgets: active, rowPlan: plan }, D);
  // Keep published URLs available for widgets selected in the editor later.
  const remaining = Object.keys(P.widgets).filter(name => !active.includes(name));
  const additional = P.generateAssets({ ...c, widgets: remaining, rowPlan: remaining.map(() => 1) }, D);
  [...selected, ...additional].forEach(({ name, svg }) => {
    fs.writeFileSync(`assets/${name}.svg`, svg);
  });

  // Use the exact same balanced row-by-row Markdown generator as the web editor
  const md = P.generateMarkdown({ ...c, widgets: active, rowPlan: plan }, {
    // Absolute URLs so the Markdown still works when pasted outside this repository.
    baseUrl: process.env.GITHUB_REPOSITORY
      ? P.githubAssetsUrl(...process.env.GITHUB_REPOSITORY.split('/'), process.env.GITHUB_REF_NAME || 'main')
      : './assets'
  }) + '\n';
  const out = process.argv.includes('--profile') || (process.env.GITHUB_REPOSITORY || '').toLowerCase() === `${c.user}/${c.user}`.toLowerCase()
    ? 'README.md'
    : 'PROFILE.md';
  fs.writeFileSync(out, md);
  console.log(`Built ${selected.length + additional.length} SVG widgets -> ${out}`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
