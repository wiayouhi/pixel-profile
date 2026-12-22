const fs=require('fs'), P=require('../docs/render.js'), c=require('../docs/config.json');
const api=async(u,o={})=>{const res=await fetch(u,{...o,headers:{'User-Agent':'profile',...(process.env.GITHUB_TOKEN&&{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`})}});
  if(!res.ok) throw new Error(res.status+' '+u); return res.json();};
(async()=>{
  const base=`https://api.github.com/users/${c.user}`, user=await api(base), repos=[];
  for(let p=1;;p++){const b=await api(`${base}/repos?per_page=100&page=${p}`);repos.push(...b);if(b.length<100)break;}
  const q=await api('https://api.github.com/graphql',{method:'POST',body:JSON.stringify({query:
    'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{weeks{contributionDays{contributionCount}}}}}}',variables:{u:c.user}})});
  const weeks=q.data.user.contributionsCollection.contributionCalendar.weeks.map(w=>w.contributionDays.map(d=>d.contributionCount));
  const D=P.toData(user,repos,weeks);
  D.discord=await P.discord(c.discord).catch(()=>null);
  // GitHub blocks external images inside SVG, so embed them
  for(const k of ['avatar','large','small']) if(D.discord?.[k]) D.discord[k]=await fetch(D.discord[k]).then(async r=>r.ok?`data:${r.headers.get('content-type')};base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}`:'').catch(()=>'');
  fs.mkdirSync('assets',{recursive:true});
  const html=c.widgets.map(n=>{fs.writeFileSync(`assets/${n}.svg`,P.widgets[n](c,D));
    const img=`<img src="./assets/${n}.svg" width="${c.columns===2&&n!=='hero'?'49%':'100%'}" alt="${n}">`;
    return n==='latest'&&D.latest[0]?`<a href="${D.latest[0].url}">${img}</a>`:img;});
  if(c.counter) html.push(`<img src="${c.counter}" alt="visitors">`);
  const out=(process.env.GITHUB_REPOSITORY||'').toLowerCase()===`${c.user}/${c.user}`.toLowerCase()?'README.md':'PROFILE.md';
  fs.writeFileSync(out,`<div align="center">\n\n${html.join(c.columns===2?'\n':'\n\n')}\n\n</div>\n`);
})().catch(e=>{console.error(e);process.exit(1)});
