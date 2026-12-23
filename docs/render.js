(function(root){
const F={
  0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71111',8:'75757',9:'75717',
  A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',
  K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',
  U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','-':'00700','.':'00002','_':'00007','+':'02720'
};

const THEMES={
  crimson:{bg:'#0d0303',card:'#160605',card2:'#220a08',line:'#3f140e',fg:'#fff1ec',dim:'#b5766b',ac:'#ff4a24',ac2:'#ff8a4c'},
  amber:  {bg:'#0d0800',card:'#161004',card2:'#221908',line:'#3d2d0c',fg:'#fff7e0',dim:'#b09660',ac:'#ffb000',ac2:'#ffd45c'},
  ice:    {bg:'#030a0f',card:'#06121a',card2:'#0a1c28',line:'#123346',fg:'#ecfaff',dim:'#6f9db5',ac:'#38d6ff',ac2:'#a5ecff'},
  toxic:  {bg:'#060a02',card:'#0d1405',card2:'#141f08',line:'#27390f',fg:'#f6ffe8',dim:'#89a064',ac:'#a6ff1a',ac2:'#e4ff5c'},
  mono:   {mono:1,bg:'#070708',card:'#0f0f12',card2:'#17171c',line:'#27272e',fg:'#f4f4f5',dim:'#8a8a95',ac:'#f4f4f5',ac2:'#a1a1aa'},
  slate:  {mono:1,bg:'#090b0f',card:'#10141b',card2:'#171d26',line:'#262f3d',fg:'#eef2f7',dim:'#7f8c9e',ac:'#cbd5e1',ac2:'#64748b'},
  ember:  {bg:'#0e0a09',card:'#16100f',card2:'#1e1614',line:'#32231e',fg:'#f6ece8',dim:'#998078',ac:'#ff5a36',ac2:'#ffb347'},
  ocean:  {bg:'#060c13',card:'#0c1520',card2:'#122030',line:'#1e3248',fg:'#e8f2fc',dim:'#758fa8',ac:'#38bdf8',ac2:'#2dd4bf'},
  matrix: {bg:'#040a06',card:'#09130c',card2:'#0e1d13',line:'#1a3622',fg:'#e4f7ea',dim:'#689674',ac:'#22e570',ac2:'#86efac'},
  violet: {bg:'#0b0912',card:'#14111f',card2:'#1d182d',line:'#2e2744',fg:'#f0edfc',dim:'#8a81a8',ac:'#a78bfa',ac2:'#f472b6'},
  cyber:  {bg:'#070711',card:'#0f1022',card2:'#171833',line:'#2a2c54',fg:'#eef2ff',dim:'#8389b5',ac:'#00f0ff',ac2:'#ff2a85'},
  sakura: {bg:'#11090d',card:'#1a1016',card2:'#25161f',line:'#3c2231',fg:'#fdf2f8',dim:'#a67b90',ac:'#ff7eb6',ac2:'#fcd34d'},
  solar:  {bg:'#0f0c06',card:'#18130a',card2:'#231b0e',line:'#3a2d18',fg:'#fef9e7',dim:'#a89668',ac:'#fbbf24',ac2:'#fb7185'},
  nord:   {bg:'#0b1017',card:'#131a24',card2:'#1b2432',line:'#2b384c',fg:'#eceff4',dim:'#7f92ab',ac:'#88c0d0',ac2:'#a3be8c'},
  emerald:{bg:'#050d0c',card:'#0a1715',card2:'#102320',line:'#1c3b36',fg:'#e6faf5',dim:'#6e9e94',ac:'#10b981',ac2:'#34d399'},
  sunset: {bg:'#120a0d',card:'#1c1116',card2:'#27181f',line:'#3e2531',fg:'#fff1f2',dim:'#a87d88',ac:'#fb7185',ac2:'#fb923c'},
  paper:  {light:1,bg:'#f4f3ef',card:'#ffffff',card2:'#f8f7f3',line:'#dcd9d0',fg:'#18181b',dim:'#71716a',ac:'#18181b',ac2:'#71717a'}
};

const CHAR_SETS={
  blocks:  [' ','░','░','▒','▒','▓','▓','█','█','█'],
  symbols: [' ','·',':','+','*','◆','◈','●','◉','★'],
  braille: [' ','⋅','∘','○','◎','●','◉','▣','▤','■'],
  cyber:   [' ','-','=','+','/','\\','#','%','@','❖']
};

const LANG_COLORS={
  python:'#3776AB',javascript:'#F7DF1E',typescript:'#3178C6',java:'#EA2D2E',
  'c++':'#00599C',cpp:'#00599C',c:'#A8B9CC','c#':'#68217A',csharp:'#68217A',
  go:'#00ADD8',golang:'#00ADD8',rust:'#DEA584',ruby:'#CC342D',php:'#777BB4',
  swift:'#F05138',kotlin:'#7F52FF',html:'#E34F26',css:'#1572B6',
  react:'#61DAFB',vue:'#4FC08D','next.js':'#9ca3af',nextjs:'#9ca3af',
  'node.js':'#5FA04E',nodejs:'#5FA04E',node:'#5FA04E',docker:'#2496ED',
  git:'#F05032',github:'#9ca3af',linux:'#FCC624',sql:'#336791',
  postgres:'#336791',postgresql:'#336791',mongodb:'#47A248',
  tailwind:'#38B2AC',tailwindcss:'#38B2AC',dart:'#0175C2',flutter:'#02569B',
  lua:'#2C2D72',shell:'#4EAA25',bash:'#4EAA25',graphql:'#E10098',
  figma:'#F24E1E',firebase:'#FFCA28'
};

const META={
  hero:       {cat:'identity',label:'Hero Card',desc:'Dot-matrix name, morphing portrait, rotating texts & cursor',h:330,wide:true},
  portrait:   {cat:'identity',label:'Portrait Studio',desc:'Artistic photo card morphing between special chars & squares',h:340,wide:false},
  banner:     {cat:'identity',label:'Holo Banner',desc:'Wide luminous profile banner with animated wave grid',h:210,wide:true},
  show:       {cat:'identity',label:'Scene Showcase',desc:'3-scene story: intro, repo table & animated chart',h:250,wide:true},
  discord:    {cat:'social',  label:'Discord Live',desc:'Avatar, pulsing status ring, activity & Spotify',h:186,wide:false},
  spotify:    {cat:'social',  label:'Now Playing',desc:'Vinyl/album spin, progress bar & live equalizer',h:186,wide:false},
  social:     {cat:'social',  label:'Social Links',desc:'Clean icon bar for GitHub, Discord, Email & Web',h:140,wide:true},
  clock:      {cat:'social',  label:'Local Clock',desc:'Animated radar clock & collaboration availability',h:186,wide:false},
  numbers:    {cat:'stats',   label:'KPI Numbers',desc:'Rolling odometer counters with glossy trend bars',h:156,wide:true},
  streak:     {cat:'stats',   label:'Streak Ring',desc:'Current streak, longest streak & total gauge ring',h:186,wide:false},
  activity:   {cat:'stats',   label:'Activity Map',desc:'53-week contribution dots with diagonal wave',h:198,wide:true},
  heatmap_3d: {cat:'stats',   label:'3D Heatmap',desc:'Isometric prism contribution bars with shimmer',h:220,wide:true},
  log:        {cat:'code',    label:'Git Log',desc:'Animated commit graph of latest repositories',h:230,wide:false},
  board:      {cat:'code',    label:'Departures Board',desc:'Airport split-flap board for latest projects',h:240,wide:true},
  changelog:  {cat:'code',    label:'Release Notes',desc:'Versioned changelog cards for recent pushes',h:230,wide:false},
  repos_cards:{cat:'code',    label:'Repo Bento Grid',desc:'2x2 featured repository cards with language logos',h:240,wide:true},
  stack:      {cat:'langs',   label:'Tech Stack',desc:'Tool tiles featuring crisp inline SVG logos',h:220,wide:true},
  langs_grid: {cat:'langs',   label:'Language Logos',desc:'Showcase grid of language icons & share badges',h:210,wide:true},
  languages:  {cat:'langs',   label:'Language Bars',desc:'Growing glossy share bars with language logos',h:240,wide:false},
  donut:      {cat:'langs',   label:'Language Donut',desc:'Animated ring chart with orbiting dot & logos',h:240,wide:false},
  radar:      {cat:'visual',  label:'Skills Radar',desc:'Hexagonal skill chart with rotating scan sweep',h:260,wide:false},
  terminal:   {cat:'code',    label:'Terminal Session',desc:'Neofetch-style terminal with blinking cursor',h:230,wide:false},
  timeline:   {cat:'visual',  label:'Journey Timeline',desc:'Glowing milestone rail across your dev journey',h:190,wide:true},
  quotes:     {cat:'visual',  label:'Quote Ticker',desc:'Crossfading dev quotes with glossy accent bar',h:168,wide:true},
  badges:     {cat:'visual',  label:'Shiny Badges',desc:'Metallic achievement badges with diagonal gleam',h:176,wide:true},
  weather:    {cat:'visual',  label:'Coding Vibe',desc:'Liquid energy meters: focus, flow & caffeine',h:210,wide:false},
  ascii_card: {cat:'visual',  label:'Glyph Matrix',desc:'Box-drawing cyber card with animated unicode',h:220,wide:false},
  footer:     {cat:'visual',  label:'Wave Footer',desc:'Layered animated sine-wave sign-off footer',h:150,wide:true},
  // 20 NEW WIDGETS (29–48)
  id_card:      {cat:'identity',label:'Dev ID Badge',desc:'Digital access badge with clear portrait & QR chip',h:240,wide:false},
  metrics_bar:  {cat:'stats',   label:'Metrics Ribbon',desc:'Sleek horizontal KPI strip with pulse dividers',h:126,wide:true},
  commit_pulse: {cat:'stats',   label:'Commit Waveform',desc:'Animated ECG-style weekly activity pulse line',h:200,wide:true},
  focus_ring:   {cat:'stats',   label:'Concentric Rings',desc:'Apple-style nested rings for coding metrics',h:240,wide:false},
  calendar_mini:{cat:'stats',   label:'Mini Calendar',desc:'Compact recent 16-week contribution grid',h:210,wide:false},
  skills_bars:  {cat:'langs',   label:'Skills Bars v2',desc:'Modern sleek proficiency bars (replaces old skills)',h:240,wide:false},
  skills_pills: {cat:'langs',   label:'Logo Pills',desc:'Clean capsule strip of tools with inline SVG logos',h:190,wide:true},
  roadmap:      {cat:'code',    label:'Dev Roadmap',desc:'Active goals & milestones with status checkboxes',h:230,wide:false},
  now_building: {cat:'code',    label:'Now Building',desc:'Spotlight project card with progress shimmer',h:220,wide:false},
  tech_orbit:   {cat:'langs',   label:'Tech Orbit',desc:'Language logos orbiting smoothly around your core',h:280,wide:false},
  binary_wave:  {cat:'visual',  label:'Binary Wave',desc:'Minimalist flowing 0/1 dot-matrix wave ribbon',h:160,wide:true},
  sound_bars:   {cat:'visual',  label:'Audio Spectrum',desc:'Wide sleek equalizer visualizer with gloss',h:168,wide:true},
  mini_stats:   {cat:'stats',   label:'Compact Stats',desc:'Ultra-clean minimalist summary card for 2-col',h:220,wide:false},
  pinned_duo:   {cat:'code',    label:'Pinned Duo',desc:'Top 2 featured repos displayed side by side',h:200,wide:true},
  trophy_row:   {cat:'stats',   label:'Trophy Shelf',desc:'Metallic milestone trophy cards with gleam',h:186,wide:true},
  git_branch:   {cat:'code',    label:'Git Branches',desc:'Visual branching diagram from main to release',h:210,wide:true},
  availability: {cat:'social',  label:'Open Beacon',desc:'Bold availability card with pulsing radar ring',h:200,wide:false},
  contact_card: {cat:'social',  label:'Contact Card',desc:'Clean business-card layout with links & location',h:220,wide:false},
  code_snippet: {cat:'code',    label:'Profile Code',desc:'Minimal JSON/JS developer profile snippet card',h:240,wide:false},
  divider_glow: {cat:'visual',  label:'Glow Divider',desc:'Luminous animated section divider bar',h:84,wide:true}
};

const e=s=>String(s==null?'':s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const rect=(x,y,w,h,f,a='')=>`<rect x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" width="${Math.max(0,+w).toFixed(1)}" height="${Math.max(0,+h).toFixed(1)}" fill="${f}" ${a}/>`;
const tx=(x,y,s,f,size=14,a='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" fill="${f}" font-size="${size}" ${a}>${e(s)}</text>`;
const dl=s=>`style="animation-delay:${(+s).toFixed(2)}s"`;
const hashStr=s=>{let h=0;for(const ch of String(s||''))h=(h*31+ch.charCodeAt(0))>>>0;return h;};
const safeId=s=>String(s||'w').replace(/[^a-zA-Z0-9_-]/g,'');

// Speed multiplier
function speedMul(c){
  return c&&c.speed==='fast'?0.65:c&&c.speed==='slow'?1.45:1;
}

// Inline crisp SVG logo for programming languages & dev tools
function langLogo(name,x,y,size=24,t){
  const raw=String(name||'').trim(), k=raw.toLowerCase();
  const col=LANG_COLORS[k]||(t?t.ac:'#38bdf8');
  const bg=t&&t.light?'#eeede8':'#0c0d12';
  const r=Math.max(4,size*0.24);
  const cx=x+size/2, cy=y+size/2, s=size/24;
  let mark='';
  const g=inner=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${s.toFixed(3)})">${inner}</g>`;

  if(k==='python'){
    mark=g(`<path d="M11.9 3C8.2 3 8.5 4.6 8.5 4.6v1.7h3.5v.5H7S4.5 6.5 4.5 10.2s2.2 3.5 2.2 3.5H8v-1.7s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V5.3S16.3 3 11.9 3zm-2 1.3a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3776AB"/><path d="M12.1 21c3.7 0 3.4-1.6 3.4-1.6v-1.7H12v-.5h5s2.5.3 2.5-3.4-2.2-3.5-2.2-3.5H16V12s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2v2.5S7.7 21 12.1 21zm2-1.3a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#FFD43B"/>`);
  }else if(k==='javascript'||k==='js'){
    mark=rect(x,y,size,size,'#F7DF1E',`rx="${r}"`)+tx(x+size*0.86,y+size*0.82,'JS','#18181b',Math.round(size*0.48),'text-anchor="end" font-weight="800"');
  }else if(k==='typescript'||k==='ts'){
    mark=rect(x,y,size,size,'#3178C6',`rx="${r}"`)+tx(x+size*0.86,y+size*0.82,'TS','#ffffff',Math.round(size*0.48),'text-anchor="end" font-weight="800"');
  }else if(k==='react'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#61DAFB" stroke-opacity=".35"`)+g(`<ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="none" stroke="#61DAFB" stroke-width="1.3"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="none" stroke="#61DAFB" stroke-width="1.3" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="8.5" ry="3.2" fill="none" stroke="#61DAFB" stroke-width="1.3" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.8" fill="#61DAFB"/>`);
  }else if(k==='vue'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#4FC08D" stroke-opacity=".35"`)+g(`<polygon points="3,5 12,20 21,5 17.5,5 12,14.2 6.5,5" fill="#4FC08D"/><polygon points="6.5,5 12,14.2 17.5,5 14.3,5 12,9 9.7,5" fill="#35495E"/>`);
  }else if(k==='html'){
    mark=g(`<polygon points="4,3 20,3 18.5,18.5 12,21 5.5,18.5" fill="#E34F26"/><polygon points="12,4.5 18.3,4.5 17.1,17.3 12,19" fill="#EF652A"/><path d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.8l-.5 4.8L12 18l-3.5-1.2-.2-2.6h2.2l.1 1 1.4.5 1.4-.5.2-1.4H8.2z" fill="#fff"/>`);
  }else if(k==='css'){
    mark=g(`<polygon points="4,3 20,3 18.5,18.5 12,21 5.5,18.5" fill="#1572B6"/><polygon points="12,4.5 18.3,4.5 17.1,17.3 12,19" fill="#33A9DC"/><path d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.8l-.5 4.8L12 18l-3.5-1.2-.2-2.6h2.2l.1 1 1.4.5 1.4-.5.2-1.4H8.2z" fill="#fff"/>`);
  }else if(k==='node.js'||k==='nodejs'||k==='node'){
    mark=g(`<polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#5FA04E"/>`)+tx(cx,cy+size*0.18,'N','#ffffff',Math.round(size*0.48),'text-anchor="middle" font-weight="800"');
  }else if(k==='next.js'||k==='nextjs'){
    mark=`<circle cx="${cx}" cy="${cy}" r="${(size/2-1).toFixed(1)}" fill="#09090b" stroke="#fff" stroke-opacity=".5"/>`+tx(cx,cy+size*0.18,'N','#ffffff',Math.round(size*0.48),'text-anchor="middle" font-weight="800"');
  }else if(k==='git'){
    mark=g(`<rect x="5" y="5" width="14" height="14" rx="2.5" fill="#F05032" transform="rotate(45 12 12)"/><circle cx="12" cy="8.5" r="1.5" fill="#fff"/><circle cx="12" cy="15.5" r="1.5" fill="#fff"/><circle cx="15.3" cy="12" r="1.5" fill="#fff"/><path d="M12 9.5v5M12.8 9.3l1.9 2" stroke="#fff" stroke-width="1.3"/>`);
  }else if(k==='docker'){
    mark=rect(x,y,size,size,'#2496ED',`rx="${r}"`)+g(`<path d="M4 13h14c.8 0 1.4-.4 1.8-1-.7-.5-1.6-.6-2.3-.2-.2-1-.9-1.8-1.8-2.2-.6.8-.7 1.8-.3 2.7H4v.7z" fill="#fff"/><rect x="6" y="9" width="2.4" height="2.4" fill="#fff" rx=".3"/><rect x="9" y="9" width="2.4" height="2.4" fill="#fff" rx=".3"/><rect x="12" y="9" width="2.4" height="2.4" fill="#fff" rx=".3"/><rect x="9" y="6" width="2.4" height="2.4" fill="#fff" rx=".3"/><path d="M4.5 14c.3 3 2.5 5 6.8 5 4.5 0 7.2-2.2 7.9-5H4.5z" fill="#fff"/>`);
  }else if(k==='rust'){
    mark=`<circle cx="${cx}" cy="${cy}" r="${(size/2-1).toFixed(1)}" fill="#0e0a09" stroke="#DEA584" stroke-width="1.8"/>`+tx(cx,cy+size*0.18,'R','#DEA584',Math.round(size*0.48),'text-anchor="middle" font-weight="800"');
  }else if(k==='go'||k==='golang'){
    mark=rect(x,y,size,size,'#00ADD8',`rx="${r}"`)+tx(cx,cy+size*0.17,'GO','#ffffff',Math.round(size*0.4),'text-anchor="middle" font-weight="800"');
  }else if(k==='java'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#EA2D2E" stroke-opacity=".5"`)+g(`<path d="M8 14c0 2.5 8 2.5 8 0v-2H8v2z" fill="#5382A1"/><path d="M16 12.2h1.4c1 0 1.4.6 1.4 1.2s-.6 1.2-1.4 1.2H16" fill="none" stroke="#5382A1" stroke-width="1.2"/><path d="M10.5 9.5c-.7-1 .7-1.8.2-3M13.5 9.5c-.7-1 .7-1.8.2-3" fill="none" stroke="#EA2D2E" stroke-width="1.3" stroke-linecap="round"/><path d="M6.5 17.5c2 1.2 9 1.2 11 0" fill="none" stroke="#5382A1" stroke-width="1.4" stroke-linecap="round"/>`);
  }else if(k==='c++'||k==='cpp'){
    mark=g(`<polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#00599C"/>`)+tx(cx,cy+size*0.17,'C++','#ffffff',Math.round(size*0.33),'text-anchor="middle" font-weight="800"');
  }else if(k==='c#'||k==='csharp'){
    mark=g(`<polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="#68217A"/>`)+tx(cx,cy+size*0.17,'C#','#ffffff',Math.round(size*0.36),'text-anchor="middle" font-weight="800"');
  }else if(k==='ruby'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#CC342D" stroke-opacity=".5"`)+g(`<polygon points="6,8 12,5 18,8 20,12 12,19 4,12" fill="#CC342D"/><polygon points="6,8 12,11 18,8 12,5" fill="#FF6B6B" opacity=".75"/>`);
  }else if(k==='php'){
    mark=`<ellipse cx="${cx}" cy="${cy}" rx="${(size/2-0.5).toFixed(1)}" ry="${(size*0.36).toFixed(1)}" fill="#777BB4"/>`+tx(cx,cy+size*0.14,'PHP','#ffffff',Math.round(size*0.29),'text-anchor="middle" font-weight="800"');
  }else if(k==='swift'){
    mark=rect(x,y,size,size,'#F05138',`rx="${r}"`)+g(`<path d="M16.8 14.2c1.2-2.2.8-5.1-.8-7.4 1 2.1.5 4.2-.8 5.2-2-1.8-4.4-4-6.3-5.8 1 1.7 2.5 3.6 3.7 4.8-2-1-4.1-2.5-5.6-4.1 1.4 2.1 3.3 4.2 5.4 5.7-1.6.9-3.9 1-6.4.2 2.4 2.6 6.8 3.6 10.1 1.9 1.1.5 2.1.6 2.9-.1-.7-.2-1.5-.3-2.2-.4z" fill="#fff"/>`);
  }else if(k==='kotlin'){
    mark=rect(x,y,size,size,'#7F52FF',`rx="${r}"`)+g(`<polygon points="4,4 20,4 12,12 20,20 4,20" fill="#B125EA"/><polygon points="4,4 13,4 4,13" fill="#FF8900" opacity=".85"/>`);
  }else if(k==='tailwind'||k==='tailwindcss'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#38B2AC" stroke-opacity=".4"`)+g(`<path d="M12 7c-2.4 0-3.9 1.2-4.5 3.6.9-1.2 2-1.6 3.2-1.3.7.2 1.2.7 1.7 1.2.9.9 1.9 2 4.1 2 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-2 1.6-3.2 1.3-.7-.2-1.2-.7-1.7-1.2C15.2 8.1 14.2 7 12 7zM7.5 12.5C5.1 12.5 3.6 13.7 3 16.1c.9-1.2 2-1.6 3.2-1.3.7.2 1.2.7 1.7 1.2.9.9 1.9 2 4.1 2 2.4 0 3.9-1.2 4.5-3.6-.9 1.2-2 1.6-3.2 1.3-.7-.2-1.2-.7-1.7-1.2-.9-.9-1.9-2-4.1-2z" fill="#38B2AC"/>`);
  }else if(k==='github'){
    mark=`<circle cx="${cx}" cy="${cy}" r="${(size/2-1).toFixed(1)}" fill="#24292f"/>`+g(`<path d="M12 4.5a7.5 7.5 0 00-2.4 14.6c.4.1.5-.2.5-.4v-1.4c-2.1.4-2.5-.9-2.5-.9-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.7.1 1.1.8 1.1.8.7 1.1 1.7.8 2.1.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-1 .1-2 0 0 .6-.2 2 .8a7 7 0 013.8 0c1.4-1 2-.8 2-.8.4 1 .2 1.8.1 2 .5.5.8 1.2.8 2 0 2.9-1.8 3.5-3.5 3.7.3.2.5.7.5 1.4v2c0 .2.1.5.5.4A7.5 7.5 0 0012 4.5z" fill="#fff"/>`);
  }else if(k==='linux'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#FCC624" stroke-opacity=".4"`)+g(`<ellipse cx="12" cy="14" rx="5.2" ry="6" fill="#18181b" stroke="#FCC624" stroke-width="1"/><ellipse cx="12" cy="14.5" rx="3.2" ry="4" fill="#fff"/><circle cx="10.5" cy="9" r="1" fill="#fff"/><circle cx="13.5" cy="9" r="1" fill="#fff"/><polygon points="10.5,11 13.5,11 12,12.8" fill="#FCC624"/>`);
  }else if(k==='sql'||k==='postgres'||k==='postgresql'){
    mark=rect(x,y,size,size,'#336791',`rx="${r}"`)+g(`<ellipse cx="12" cy="7.5" rx="5.5" ry="2.2" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M6.5 7.5v9c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2v-9" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M6.5 12c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2" fill="none" stroke="#fff" stroke-width="1.2"/>`);
  }else if(k==='mongodb'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#47A248" stroke-opacity=".4"`)+g(`<path d="M12 4s4.5 4.2 4.5 8.8c0 3.2-2.2 5.5-4.1 6.2v1.5h-.8V19c-1.9-.7-4.1-3-4.1-6.2C7.5 8.2 12 4 12 4z" fill="#47A248"/><line x1="12" y1="6.5" x2="12" y2="18.5" stroke="#a7f3d0" stroke-width="1"/>`);
  }else if(k==='dart'||k==='flutter'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#38bdf8" stroke-opacity=".4"`)+g(`<polygon points="6,12 13,5 17.5,5 8.2,14.2" fill="#54C5F8"/><polygon points="10.2,16.2 13.5,13 17.5,13 12.2,18.2" fill="#54C5F8"/><polygon points="12.2,18.2 17.5,13 17.5,19.5" fill="#01579B"/>`);
  }else if(k==='shell'||k==='bash'){
    mark=rect(x,y,size,size,'#1e293b',`rx="${r}" stroke="#4EAA25" stroke-opacity=".6"`)+tx(x+size*0.2,y+size*0.72,'$_','#4EAA25',Math.round(size*0.42),'font-weight="800"');
  }else if(k==='graphql'){
    mark=rect(x,y,size,size,bg,`rx="${r}" stroke="#E10098" stroke-opacity=".45"`)+g(`<polygon points="12,4 19,8 19,16 12,20 5,16 5,8" fill="none" stroke="#E10098" stroke-width="1.3"/><polygon points="12,4 19,16 5,16" fill="none" stroke="#E10098" stroke-width="1.1"/><circle cx="12" cy="4" r="1.4" fill="#E10098"/><circle cx="19" cy="8" r="1.4" fill="#E10098"/><circle cx="19" cy="16" r="1.4" fill="#E10098"/><circle cx="12" cy="20" r="1.4" fill="#E10098"/><circle cx="5" cy="16" r="1.4" fill="#E10098"/><circle cx="5" cy="8" r="1.4" fill="#E10098"/>`);
  }else{
    const mono=raw.slice(0,2).toUpperCase()||'?';
    mark=rect(x,y,size,size,col,`rx="${r}" fill-opacity=".2" stroke="${col}" stroke-opacity=".7"`)+tx(cx,cy+size*0.18,mono,col,Math.round(size*(mono.length>1?0.38:0.46)),'text-anchor="middle" font-weight="800"');
  }
  return (t&&t.mono)?`<g opacity="0.88" style="filter:grayscale(1) contrast(1.1) brightness(1.08)">${mark}</g>`:mark;
}

// Helper for single-color tonal series in monochrome mode vs brand colors in color themes
function seriesColor(name,i,t){
  if(t&&t.mono){
    const shades=['#f4f4f5','#d4d4d8','#a1a1aa','#71717a','#52525b','#3f3f46'];
    return shades[i%shades.length];
  }
  return LANG_COLORS[String(name||'').toLowerCase()]||(t?t.ac:'#38bdf8');
}

// Base card wrapper with glossy sheen sweep, traveling accent border & smooth loops
// ลายอนิเมชันวนลูป 10 แบบ วางในแถบว่างของการ์ด (ไม่ทับข้อความ)
function loopFx(kind,h,t,speed){
  const c=t.ac,c2=t.ac2||t.ac,y=h-9,R=t.corner==='square'?0:16;
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const a=(cls,i,step)=>`class="${cls}" style="animation-duration:${speed}s;animation-delay:${(i*step-speed).toFixed(2)}s"`;
  switch(kind){
    case 0: return many(30,i=>`<circle cx="${305+i*10}" cy="${y}" r="2.2" fill="${c}" ${a('px-glow',i,.08)}/>`);
    case 1: return many(18,i=>`<rect x="${342+i*12}" y="${y-4}" width="8" height="8" rx="1.5" fill="${i%2?c2:c}" ${a('px-grow',i,.11)}/>`);
    case 2: return many(9,i=>`<circle cx="24" cy="${y}" r="${(3.2-i*.3).toFixed(1)}" fill="${c}" opacity="${(1-i*.1).toFixed(1)}" ${a('px-comet',i,.05)}/>`);
    case 3: return many(16,i=>`<rect x="${520+i*9}" y="22" width="5" height="18" rx="2" fill="${c}" opacity=".55" ${a('px-eq',(i*7)%16,.09)}/>`);
    case 4: return many(12,i=>`<rect x="${366+i*15}" y="${y-3}" width="6" height="6" fill="${c}" ${a('px-spin',i,.14)}/>`);
    case 5: return many(4,i=>`<circle cx="600" cy="31" r="14" fill="none" stroke="${c}" stroke-width="1.5" ${a('px-ring',i,speed/4)}/>`);
    case 6: return many(24,i=>`<circle cx="${335+i*10}" cy="${y}" r="2.4" fill="${i%3?c:c2}" ${a('px-wave',i,.09)}/>`);
    case 7: return [[10,10,1,1],[890,10,-1,1],[10,h-10,1,-1],[890,h-10,-1,-1]].map(([x,v,dx,dy],i)=>`<path d="M${x} ${v+dy*18}V${v}H${x+dx*18}" fill="none" stroke="${c}" stroke-width="2.5" ${a('px-glow',i,speed/4)}/>`).join('');
    case 8: return `<rect x="5" y="5" width="890" height="${h-10}" rx="${R}" fill="none" stroke="${c}" stroke-width="2" pathLength="1000" stroke-dasharray="3 17 8 17 16 939" class="px-orbit" style="animation-duration:${speed*2}s"/>`;
    default: return many(22,i=>`<rect x="${40+i*39}" y="${y}" width="3.5" height="3.5" fill="${i%2?c:c2}" ${a('px-rise',(i*5)%22,.13)}/>`);
  }
}
// แผ่นบังที่เปิดออกทีละชิ้น แล้วปิดกลับตอนจบรอบ (ไม่ใช้การจางหาย)
function reveal(kind,h,t){
  const st=d=>`style="animation-delay:${d.toFixed(2)}s"`;
  let out='';
  if(kind==='squares'){
    for(let y=0;y<h;y+=45) for(let x=0;x<900;x+=45)
      out+=`<rect class="px-tile" x="${x}" y="${y}" width="45.5" height="45.5" fill="${t.card}" stroke="${t.ac}" stroke-width="1" ${st((x+y)/45*.055)}/>`;
  }else if(kind==='lines'){
    for(let y=0,i=0;y<h;y+=22,i++)
      out+=`<rect class="px-line" x="0" y="${y}" width="900" height="22.5" fill="${t.card}" stroke="${t.ac}" stroke-width="1" ${st(i*.11)}/>`;
  }else if(kind==='blinds'){
    for(let x=0,i=0;x<900;x+=60,i++)
      out+=`<rect class="px-blind" x="${x}" y="0" width="60.5" height="${h}" fill="${t.card}" stroke="${t.ac}" stroke-width="1" ${st(i*.07)}/>`;
  }
  return out;
}

function card(h,t,title,body,opts={}){
  const off=t.off;
  const id=safeId(opts.id||title||'c');
  const sp=t.sp||1;
  const d=(s)=>(s*sp).toFixed(2)+'s';
  const animList=['gloss','breathe','float','wave','pulse','neon','glitch'];
  const animStyle=t.animStyle==='random'
    ? animList[hashStr(id)%animList.length]
    : (t.animStyle||'gloss');
  const edge=off?'none':(t.edge||(t.gloss===false?'none':'auto'));
  const sweep=edge==='auto'||edge==='sweep', line=edge==='auto'||edge==='line';
  const neon=edge==='neon'||(edge==='auto'&&animStyle==='neon');
  const R=t.corner==='square'?0:18;
  const rootCls=off?'':(animStyle==='breathe'?'fx-breathe':animStyle==='float'?'fx-float':animStyle==='glitch'?'fx-glitch':animStyle==='neon'?'fx-neon':'');
  const order=Math.max(0,Object.keys(widgets).indexOf(opts.id));
  const speed=+((2.4+(order%5)*.35)*sp).toFixed(2);
  const fx=off?'':`<g pointer-events="none">${loopFx(order%10,h,t,speed)}</g>`;
  const entrance=!t.entrance||t.entrance==='auto'?['squares','lines','blinds'][order%3]:t.entrance;
  const cover=off?'':`<g pointer-events="none">${reveal(entrance,h,t)}</g>`;
  const badge=opts.badge?tx(870,36,opts.badge,t.ac,12,'text-anchor="end" font-weight="700" letter-spacing="1.2"'):'';
  const glossOp=t.light?0.35:0.13;
  const beam=sweep?`<rect class="gloss-beam" x="-260" y="-40" width="180" height="${h+80}" fill="url(#gl-${id})" transform="skewX(-22)"/>`:'';
  const top=line?`<rect class="edge-beam" x="0" y="1" width="220" height="2" fill="url(#ed-${id})" opacity="0.9"/>`:'';
  const run=neon?`<rect x="1.5" y="1.5" width="897" height="${h-3}" rx="${R}" fill="none" stroke="${t.ac}" stroke-width="1.6" stroke-dasharray="140 900" class="neon-run" opacity="0.85"/>`:'';
  const solid=t.edge==='static'?`<rect class="edge-static" x="1.5" y="1.5" width="897" height="${h-3}" rx="${R}" fill="none" stroke="${t.ac}" stroke-width="2"/>`:'';
  const edgeLayer=beam||top||run?`
    <g clip-path="url(#cp-${id})" pointer-events="none">${beam}${top}${run}</g>`:'';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">
<defs>
  <clipPath id="cp-${id}">${rect(1,1,898,h-2,'#000',`rx="${R}"`)}</clipPath>
  <linearGradient id="bg-${id}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${t.card2||t.card}"/>
    <stop offset="100%" stop-color="${t.card}"/>
  </linearGradient>
  <linearGradient id="ac-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="${t.ac}"/>
    <stop offset="100%" stop-color="${t.ac2||t.ac}"/>
  </linearGradient>
  <linearGradient id="gl-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset="48%" stop-color="#ffffff" stop-opacity="${glossOp}"/>
    <stop offset="52%" stop-color="${t.ac}" stop-opacity="${(glossOp*0.85).toFixed(2)}"/>
    <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="ed-${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="${t.ac}" stop-opacity="0"/>
    <stop offset="50%" stop-color="${t.ac2||t.ac}" stop-opacity="1"/>
    <stop offset="100%" stop-color="${t.ac}" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="aw-${id}" cx="85%" cy="15%" r="55%">
    <stop offset="0%" stop-color="${t.ac}" stop-opacity="${t.light?'0.07':'0.14'}"/>
    <stop offset="100%" stop-color="${t.ac}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="aw2-${id}" cx="15%" cy="90%" r="50%">
    <stop offset="0%" stop-color="${t.ac2||t.ac}" stop-opacity="${t.light?'0.05':'0.09'}"/>
    <stop offset="100%" stop-color="${t.ac2||t.ac}" stop-opacity="0"/>
  </radialGradient>
</defs>
<style>
  .in,.f{transform-box:fill-box;transform-origin:center;animation:z ${d(7.5)} cubic-bezier(.22,1,.36,1) infinite both}
  @keyframes z{0%,16%,100%{transform:none}8%{transform:scale(1.14) translateY(-2px)}}
  .sh{transform-box:fill-box;transform-origin:center;animation:sh ${d(2.6)} ease-in-out infinite}
  @keyframes sh{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.78)}}
  .pulse-ring{transform-box:fill-box;transform-origin:center;animation:pr ${d(2.8)} ease-out infinite}
  @keyframes pr{0%{opacity:.75;transform:scale(.9)}100%{opacity:0;transform:scale(1.5)}}
  .cur{animation:cur ${d(1)} steps(1) infinite}@keyframes cur{50%{opacity:0}}
  .fl{transform-box:fill-box;transform-origin:center;animation:fl ${d(8)} ease-in-out infinite both}
  @keyframes fl{0%{transform:scaleY(0)}7%{transform:scaleY(1.12)}11%,90%{transform:none}96%,100%{transform:scaleY(0)}}
  .gr{transform-box:fill-box;transform-origin:left;animation:gr ${d(7.5)} cubic-bezier(.22,1,.36,1) infinite both}
  @keyframes gr{0%{transform:scaleX(0)}18%,88%{transform:none}98%,100%{transform:scaleX(0)}}
  .roll{animation:roll ${d(4.4)} cubic-bezier(.45,0,.2,1) infinite alternate}@keyframes roll{0%{transform:translateY(0)}}
  .sc{animation:sc ${d(12)} cubic-bezier(.4,0,.2,1) infinite both}
  @keyframes sc{0%{transform:scale(0,1)}4%,29%{transform:none}34%,100%{transform:scale(0,1)}}
  .it{transform-box:fill-box;transform-origin:center;animation:it ${d(12)} cubic-bezier(.22,1,.36,1) infinite both}
  @keyframes it{0%{transform:scale(0)}5%{transform:scale(1.08)}8%,100%{transform:none}}
  .gloss-beam{animation:gloss ${d(6.8)} cubic-bezier(.4,0,.2,1) infinite}
  @keyframes gloss{0%{transform:translateX(-120px) skewX(-22deg)}45%,100%{transform:translateX(1320px) skewX(-22deg)}}
  .edge-beam{animation:edge ${d(5.2)} ease-in-out infinite}
  @keyframes edge{0%{transform:translateX(-240px);opacity:0}18%,72%{opacity:.95}100%{transform:translateX(960px);opacity:0}}
  .spin{transform-box:fill-box;transform-origin:center;animation:spin ${d(10)} linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  .float{animation:flt ${d(4.2)} ease-in-out infinite}
  @keyframes flt{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
  .wave{animation:wv ${d(6)} ease-in-out infinite alternate}
  @keyframes wv{from{transform:translateX(-18px)}to{transform:translateX(18px)}}
  .eq{transform-box:fill-box;transform-origin:bottom;animation:eq ${d(1.1)} ease-in-out infinite alternate}
  @keyframes eq{0%{transform:scaleY(.22)}100%{transform:scaleY(1)}}
  .m-sq{transform-box:fill-box;transform-origin:center;animation:msq ${d(6.4)} ease-in-out infinite}
  @keyframes msq{0%,34%{opacity:1;transform:scale(1) rotate(0deg)}46%,84%{opacity:0;transform:scale(.25) rotate(24deg)}96%,100%{opacity:1;transform:scale(1) rotate(0deg)}}
  .m-ch{transform-box:fill-box;transform-origin:center;animation:mch ${d(6.4)} ease-in-out infinite}
  @keyframes mch{0%,34%{opacity:0;transform:scale(.35) rotate(-18deg)}46%,84%{opacity:1;transform:scale(1) rotate(0deg)}96%,100%{opacity:0;transform:scale(.35) rotate(-18deg)}}
  .draw{animation:draw ${d(6.5)} ease-in-out infinite both}
  @keyframes draw{0%{stroke-dashoffset:600}32%,86%{stroke-dashoffset:0}100%{stroke-dashoffset:600}}
  .scan{animation:scan ${d(4.8)} linear infinite}
  @keyframes scan{0%{transform:translateY(0);opacity:0}12%,88%{opacity:.65}100%{transform:translateY(260px);opacity:0}}
  .fx-breathe{transform-box:fill-box;transform-origin:center;animation:fxb ${d(5.2)} ease-in-out infinite}
  @keyframes fxb{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.92;transform:scale(.992)}}
  .fx-float{animation:fxf ${d(4.8)} ease-in-out infinite}
  @keyframes fxf{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
  .fx-glitch{animation:fxg ${d(6.2)} steps(1) infinite}
  @keyframes fxg{0%,92%,100%{transform:translateX(0)}93%{transform:translateX(3px)}95%{transform:translateX(-2px)}97%{transform:translateX(1px)}}
  .neon-run{animation:nrun ${d(4.6)} linear infinite}
  @keyframes nrun{to{stroke-dashoffset:-1040}}
  .cyc-1{animation:c1 ${d(9.6)} ease-in-out infinite}
  @keyframes c1{0%,28%{opacity:1}34%,94%{opacity:0}100%{opacity:1}}
  .cyc-2{animation:c2 ${d(9.6)} ease-in-out infinite}
  @keyframes c2{0%,28%{opacity:0}34%,62%{opacity:1}68%,100%{opacity:0}}
  .cyc-3{animation:c3 ${d(9.6)} ease-in-out infinite}
  @keyframes c3{0%,62%{opacity:0}68%,94%{opacity:1}100%{opacity:0}}
  .orbit-ccw{transform-box:fill-box;transform-origin:center;animation:orbccw ${d(14)} linear infinite}
  @keyframes orbccw{to{transform:rotate(-360deg)}}
  .stroke-pulse{stroke-dasharray:8 6;animation:spulse ${d(2.4)} linear infinite}
  @keyframes spulse{to{stroke-dashoffset:-28}}
  ${off?'*{animation:none!important}.m-ch,.cyc-2,.cyc-3{opacity:0!important}':''}
  [class^="px-"]{transform-box:fill-box;transform-origin:center;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
  .px-tile,.px-line,.px-blind{scale:0;animation-duration:${d(11)};animation-fill-mode:both}
  .px-tile{animation-name:pxt}@keyframes pxt{0%{scale:1}9%,93%{scale:0}100%{scale:1}}
  .px-line{transform-origin:left;animation-name:pxl}@keyframes pxl{0%{scale:1 1}8%,93%{scale:0 1}100%{scale:1 1}}
  .px-blind{transform-origin:top;animation-name:pxb}@keyframes pxb{0%{scale:1 1}9%,93%{scale:1 0}100%{scale:1 1}}
  .px-row{animation-name:pxq;animation-duration:${d(11)};animation-fill-mode:both}@keyframes pxq{0%{scale:0 1}8%,94%{scale:1 1}100%{scale:0 1}}
  .px-glow{animation-name:pxg}@keyframes pxg{0%,100%{filter:opacity(.12)}35%{filter:opacity(1) drop-shadow(0 0 4px ${t.ac})}}
  .px-grow{animation-name:pxw}@keyframes pxw{0%,100%{scale:.2;filter:opacity(.2)}45%{scale:1.15;filter:opacity(1)}}
  .px-comet{animation-name:pxc;animation-timing-function:linear}@keyframes pxc{to{translate:852px 0}}
  .px-eq{animation-name:pxe}@keyframes pxe{0%,100%{scale:1 .2}50%{scale:1 1}}
  .px-spin{animation-name:pxr}@keyframes pxr{0%{rotate:0deg;scale:.4}50%{rotate:180deg;scale:1.4}100%{rotate:360deg;scale:.4}}
  .px-ring{animation-name:pxn}@keyframes pxn{0%{scale:.1;filter:opacity(1)}100%{scale:1.2;filter:opacity(0)}}
  .px-wave{animation-name:pxv}@keyframes pxv{0%,100%{translate:0 2px;filter:opacity(.3)}50%{translate:0 -5px;filter:opacity(1)}}
  .px-orbit{animation-name:pxo;animation-timing-function:linear}@keyframes pxo{to{stroke-dashoffset:-1000}}
  .px-rise{animation-name:pxu}@keyframes pxu{0%{translate:0 4px;filter:opacity(0)}25%{filter:opacity(1)}100%{translate:0 -26px;filter:opacity(0)}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important}.m-ch,.cyc-2,.cyc-3{opacity:0!important}}
</style>
<g class="${rootCls}">
${rect(1,1,898,h-2,`url(#bg-${id})`,`rx="${R}" stroke="${t.line}" stroke-width="1.2"`)}
<g clip-path="url(#cp-${id})">
  ${rect(0,0,900,h,`url(#aw-${id})`)}
  ${rect(0,0,900,h,`url(#aw2-${id})`)}
  ${title?`<circle cx="32" cy="31" r="4" fill="${t.ac}" class="sh"/>${tx(46,36,title,t.dim,14,'font-weight="600" letter-spacing="0.4"')}`:''}
  ${badge}
  ${body}
  ${cover}
  ${fx}
</g>
${edgeLayer}${solid}
</g>
</svg>`;
}

// Dot-matrix LED lettering
function led(s,x,y,k,t){
  return [...String(s).toUpperCase()].map((ch,i)=>[...(F[ch]||'00000')].map((row,j)=>[4,2,1].map((b,n)=>[0,1,2,3].map(q=>{
    const on=+row&b, cx=x+(i*4+n)*k*2+(q%2)*k, cy=y+j*k*2+(q>>1)*k;
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(k*.38).toFixed(1)}" fill="${on?t.ac:t.line}" ${on?`class="f" ${dl(.2+(i*4+n)*.04)}`:'opacity="0.45"'}/>`;
  }).join('')).join('')).join('')).join('');
}

// Sample brightness matrix for built-in stylish portrait avatar
function samplePortrait(p,W,H,x,y){
  if(p&&p.length>=W*H) return +p[y*W+x]||0;
  // Stylish stylized bust silhouette with hair sweep & rim shading
  const nx=(x-W/2)/(W*0.36), ny=(y-H*0.36)/(H*0.29);
  const head=(nx*nx*1.15)+(ny*ny)<1;
  const hair=head&&((y<H*0.32&&x>W*0.18&&x<W*0.82)||(y<H*0.44&&x<W*0.29)||(y<H*0.40&&x>W*0.72));
  const neck=Math.abs(x-W/2)<W*0.11&&y>=H*0.58&&y<H*0.74;
  const sh=((x-W/2)/(W*0.44))**2+((y-H*0.97)/(H*0.31))**2<1;
  const glasses=head&&y>H*0.34&&y<H*0.41&&((x>W*0.33&&x<W*0.47)||(x>W*0.53&&x<W*0.67));
  if(glasses) return 9;
  if(hair) return Math.max(4,9-Math.floor((y/H)*5));
  if(head){
    const rim=Math.abs(nx)>0.62||ny<-0.6;
    const shade=Math.round(5+(1-Math.abs(nx))*2.2-ny*1.2+(rim?2:0));
    return Math.max(2,Math.min(8,shade));
  }
  if(neck) return 4;
  if(sh){
    const collar=Math.abs(x-W/2)<W*0.16&&y<H*0.78;
    const edge=Math.abs((x-W/2)/(W*0.44))>0.82;
    return collar?7:edge?8:Math.max(3,6-Math.floor((y-H*0.68)/4));
  }
  return 0;
}

// Clear, recognizable stylized developer avatar (used when no custom photo is uploaded)
function drawClearAvatar(fx,fy,fw,fh,t){
  const cx=fx+fw/2, cy=fy+fh/2, s=Math.min(fw,fh)/200;
  const g=inner=>`<g transform="translate(${(cx-100*s).toFixed(1)},${(cy-100*s).toFixed(1)}) scale(${s.toFixed(3)})">${inner}</g>`;
  const bg1=t.light?'#e5e4de':'#121216', bg2=t.light?'#d4d2c9':'#1e1e26';
  const skin=t.mono?(t.light?'#2c2c34':'#d8d8de'):'#f2c9b0';
  const skinD=t.mono?(t.light?'#1d1d22':'#a6a6b0'):'#d69d7e';
  const hair=t.mono?(t.light?'#111115':'#23232a'):'#1f1d28';
  const hoodie=t.mono?(t.light?'#202026':'#2c2c35'):t.card2;
  return g(`
    <rect width="200" height="200" fill="${bg1}"/>
    <circle cx="100" cy="86" r="76" fill="${bg2}" opacity="0.9"/>
    <circle cx="100" cy="86" r="68" fill="none" stroke="${t.ac}" stroke-width="1.2" opacity="0.35"/>
    <!-- Shoulders & Hoodie -->
    <path d="M26 206 C28 158 58 142 100 142 C142 142 172 158 174 206 Z" fill="${hoodie}" stroke="${t.ac}" stroke-opacity="0.35" stroke-width="1.5"/>
    <path d="M74 146 L100 172 L126 146" fill="none" stroke="${t.ac}" stroke-width="2.2" opacity="0.65"/>
    <line x1="88" y1="166" x2="88" y2="196" stroke="${t.ac}" stroke-width="1.8" opacity="0.45"/>
    <line x1="112" y1="166" x2="112" y2="196" stroke="${t.ac}" stroke-width="1.8" opacity="0.45"/>
    <!-- Neck -->
    <rect x="85" y="122" width="30" height="30" rx="12" fill="${skinD}"/>
    <!-- Ears -->
    <circle cx="57" cy="96" r="9" fill="${skinD}"/>
    <circle cx="143" cy="96" r="9" fill="${skinD}"/>
    <!-- Head / Face -->
    <rect x="60" y="48" width="80" height="86" rx="38" fill="${skin}"/>
    <!-- Hair back + styled bangs -->
    <path d="M56 88 C52 48 76 30 104 32 C134 34 148 56 144 90 C138 72 126 62 114 60 C102 68 82 70 66 64 C60 72 58 80 56 88 Z" fill="${hair}"/>
    <path d="M62 66 C74 52 96 44 120 48 C134 52 140 60 142 70" fill="none" stroke="${t.ac}" stroke-width="1.6" opacity="0.5"/>
    <!-- Eyebrows -->
    <path d="M72 84 Q81 80 89 83" fill="none" stroke="${hair}" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M111 83 Q119 80 128 84" fill="none" stroke="${hair}" stroke-width="2.8" stroke-linecap="round"/>
    <!-- Glasses -->
    <rect x="68" y="88" width="26" height="17" rx="5" fill="${t.ac}" fill-opacity="0.1" stroke="${t.ac}" stroke-width="2.2"/>
    <rect x="106" y="88" width="26" height="17" rx="5" fill="${t.ac}" fill-opacity="0.1" stroke="${t.ac}" stroke-width="2.2"/>
    <line x1="94" y1="95" x2="106" y2="95" stroke="${t.ac}" stroke-width="2.2"/>
    <!-- Eyes -->
    <circle cx="81" cy="96" r="3.4" fill="${hair}"/>
    <circle cx="119" cy="96" r="3.4" fill="${hair}"/>
    <circle cx="82.3" cy="94.7" r="1.1" fill="#fff"/>
    <circle cx="120.3" cy="94.7" r="1.1" fill="#fff"/>
    <!-- Nose & Subtle Smile -->
    <path d="M100 98 L98 110 L103 111" fill="none" stroke="${skinD}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M88 120 Q100 128 112 120" fill="none" stroke="${skinD}" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Subtle Headphones Rim -->
    <path d="M52 94 C52 54 74 36 100 36 C126 36 148 54 148 94" fill="none" stroke="${t.ac}" stroke-width="3.2" opacity="0.55"/>
    <rect x="46" y="84" width="12" height="26" rx="5" fill="${hoodie}" stroke="${t.ac}" stroke-width="1.6"/>
    <rect x="142" y="84" width="12" height="26" rx="5" fill="${hoodie}" stroke="${t.ac}" stroke-width="1.6"/>
  `);
}

// Upgraded artistic Portrait renderer: clearly recognizable face + morph / random cycle modes!
function renderPortrait(p,t,ox,oy,W=28,H=32,S=7,mode='clear_morph',charSet='symbols',id='pt',photoData=''){
  const glyphs=CHAR_SETS[charSet]||CHAR_SETS.symbols;
  const fw=W*S+18, fh=H*S+18, fx=ox-9, fy=oy-9;
  const hasPhoto=!!photoData&&String(photoData).startsWith('data:image/');

  // Crisp photo / clear avatar layer (immediately recognizable!)
  const clearLayer=hasPhoto
    ? `<image xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="${e(photoData)}" x="${fx}" y="${fy}" width="${fw}" height="${fh}" preserveAspectRatio="xMidYMid slice"/>`
    : drawClearAvatar(fx,fy,fw,fh,t);

  if(mode==='led'){
    // จุดสี่เหลี่ยม 44x52 ประกอบทีละแถว
    const S2=Math.min(W*S/44,H*S/52),x0=fx+(fw-44*S2)/2,y0=fy+(fh-52*S2)/2,sz=(S2*.82).toFixed(2);
    let rows='';
    for(let y=0;y<52;y++){
      const lv={};
      for(let x=0;x<44;x++){
        let v=p&&p.length===44*52?+p[y*44+x]||0:samplePortrait('',44,52,x,y);
        if(t.light&&p) v=9-v;
        if(v) lv[v]=(lv[v]||'')+`M${(x0+x*S2).toFixed(1)} ${(y0+y*S2).toFixed(1)}h${sz}v${sz}h-${sz}z`;
      }
      const cells=Object.keys(lv).map(v=>`<path d="${lv[v]}" fill="${v>=8?(t.ac2||t.ac):t.ac}" opacity="${(.2+v*.089).toFixed(2)}"/>`).join('');
      if(cells) rows+=`<g${t.off?'':` class="px-row" style="animation-delay:${(y*.035).toFixed(2)}s"`}>${cells}</g>`;
    }
    return rect(fx,fy,fw,fh,t.bg,'rx="6"')+rows;
  }
  // Build mosaic/glyph/halftone layers only when needed
  let sqLayer='', chLayer='', htLayer='';
  const needGrid=mode!=='photo_frame';
  if(needGrid){
    for(let y=0;y<H;y++){
      const d=(y*0.032).toFixed(2);
      let sqRow='', chRow='', htRow='';
      for(let x=0;x<W;x++){
        let v=samplePortrait(p,W,H,x,y);
        if(p&&p.length===44*52){
          const sx=Math.min(43,Math.floor(x/W*44)), sy=Math.min(51,Math.floor(y/H*52));
          v=+p[sy*44+sx]||0;
        }
        if(t.light&&p) v=9-v;
        if(!v) continue;
        // Boost contrast slightly for sharper recognition
        const frac=Math.min(1,Math.max(0.1,(v/9-0.08)*1.18));
        const px=ox+x*S, py=oy+y*S;
        const col=v>=7?(t.ac2||t.ac):t.ac;
        const op=(0.38+frac*0.62).toFixed(2);
        if(mode==='morph'||mode==='squares'||mode==='random'){
          const sz=Math.max(2,S*(0.42+frac*0.56)), off=(S-sz)/2;
          sqRow+=`<rect x="${(px+off).toFixed(1)}" y="${(py+off).toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}" rx="${(sz*0.26).toFixed(1)}" fill="${col}" opacity="${op}"/>`;
        }
        if(mode==='morph'||mode==='chars'||mode==='random'||mode==='clear_morph'){
          const gi=Math.min(glyphs.length-1,Math.max(1,Math.round(frac*(glyphs.length-1))));
          chRow+=`<text x="${(px+S/2).toFixed(1)}" y="${(py+S*0.84).toFixed(1)}" fill="${col}" font-size="${(S*1.12).toFixed(1)}" text-anchor="middle" opacity="${op}" font-weight="${v>=7?'800':'500'}">${e(glyphs[gi])}</text>`;
        }
        if(mode==='halftone'){
          htRow+=`<circle cx="${(px+S/2).toFixed(1)}" cy="${(py+S/2).toFixed(1)}" r="${(0.9+frac*S*0.44).toFixed(1)}" fill="${col}" opacity="${op}"/>`;
        }
      }
      if(sqRow) sqLayer+=`<g class="${mode==='morph'?'m-sq':mode==='random'?'cyc-2':'f'}" style="animation-delay:${mode==='random'?0:d}s">${sqRow}</g>`;
      if(chRow) chLayer+=`<g class="${(mode==='morph'||mode==='clear_morph')?'m-ch':mode==='random'?'cyc-3':'f'}" style="animation-delay:${mode==='random'?0:d}s">${chRow}</g>`;
      if(htRow) htLayer+=`<g class="f" style="animation-delay:${d}s">${htRow}</g>`;
    }
  }

  let body='';
  if(mode==='photo_frame') body=clearLayer;
  else if(mode==='clear_morph') body=`<g class="m-sq">${clearLayer}</g>${chLayer}`;
  else if(mode==='random') body=`<g class="cyc-1">${clearLayer}</g>${sqLayer}${chLayer}`;
  else body=`${rect(fx,fy,fw,fh,`url(#aw-${id})`,'opacity="0.7"')}${sqLayer}${chLayer}${htLayer}`;

  const corners=`
    <path d="M${fx-4} ${fy+14}V${fy-4}H${fx+14}" fill="none" stroke="${t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx+fw-14} ${fy-4}H${fx+fw+4}V${fy+14}" fill="none" stroke="${t.ac2||t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx-4} ${fy+fh-14}V${fy+fh+4}H${fx+14}" fill="none" stroke="${t.ac2||t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx+fw-14} ${fy+fh+4}H${fx+fw+4}V${fy+fh-14}" fill="none" stroke="${t.ac}" stroke-width="2.2" stroke-linecap="round"/>`;

  return `<g>
    <clipPath id="pcp-${id}">${rect(fx,fy,fw,fh,'#000','rx="14"')}</clipPath>
    ${rect(fx,fy,fw,fh,t.bg,`rx="14" stroke="${t.line}" stroke-width="1.2"`)}
    <g clip-path="url(#pcp-${id})">
      ${body}
      <rect class="scan" x="${fx}" y="${fy-20}" width="${fw}" height="14" fill="url(#ed-${id})" opacity="0.24"/>
    </g>
    ${corners}
  </g>`;
}

// Rolling odometer digits
function number(v,x,y,t,id,size=42){
  const d=[...String(v)], H=Math.round(size*1.2), W=Math.round(size*0.68);
  return `<clipPath id="${id}">${rect(x,y,d.length*W,H,'#000')}</clipPath><g clip-path="url(#${id})">${d.map((n,i)=>{
    const end=10+ +n; let col='';
    for(let j=0;j<=end;j++) col+=tx(x+i*W+W/2,y+H*0.78+j*H,j%10,t.fg,size,'text-anchor="middle" font-weight="800"');
    return `<g class="roll" style="transform:translateY(-${end*H}px);animation-delay:${(i*.14).toFixed(2)}s">${col}</g>`;
  }).join('')}</g>`;
}

// Helpers for data
function getStackList(c){
  return String(c.stack||'').split(',').map(v=>v.trim()).filter(Boolean).slice(0,24);
}
function getTopLangs(D,n=6){
  return (D.langs||[]).slice(0,n);
}
function getLatest(D,n=4){
  return (D.latest||[]).slice(0,n);
}

// =========================================================================
// 28 CREATIVE WIDGETS
// =========================================================================
const widgets={
  // 1. HERO
  hero(c,D,t){
    const name=(c.name||c.user||'CREATOR').slice(0,11);
    const k=Math.min(10,Math.floor(540/(name.length*8)));
    const pMode=c.portraitStyle||'clear_morph', cSet=c.charSet||'symbols';
    const port=renderPortrait(c.portrait,t,38,44,28,32,7,pMode,cSet,'hero',c.portraitImg);
    const x=282;
    const say=(c.texts&&c.texts.length?c.texts:[c.tagline||'Developer & Creator']).slice(0,3);
    const badge=c.location?`● ${c.location.toUpperCase()}`:'● AVAILABLE';
    const pill=rect(x,34,154,26,t.bg,`rx="13" stroke="${t.line}"`)+`<circle cx="${x+16}" cy="47" r="4" fill="${t.ac}" class="sh"/>`+tx(x+28,51,pMode==='morph'?'MORPH • LIVE':'ONLINE • LIVE',t.dim,11,'font-weight="700" letter-spacing="0.8"');
    const chips=getStackList(c).slice(0,5).map((s,i)=>langLogo(s,x+i*32,262,24,t)).join('');
    return card(330,t,'',
      port + pill + led(name,x,88,k,t)
      + say.map((v,i)=>tx(x,212,v,t.fg,20,say.length>1?`class="sc" ${dl(i*4)} opacity="${i?0:1}" font-weight="600"`:'font-weight="600"')).join('')
      + tx(x,242,c.tagline||c.location||'',t.dim,14)
      + chips
      + rect(x+176,266,10,18,t.ac,'class="cur" rx="2"')
      + `<circle cx="852" cy="290" r="3" fill="${t.ac2||t.ac}" class="float"/>`
      + `<circle cx="834" cy="276" r="2" fill="${t.ac}" class="sh"/>`,
      {id:'hero',badge}
    );
  },

  // 2. PORTRAIT STUDIO (Dedicated morphing special-char <-> square portrait)
  portrait(c,D,t){
    const pMode=c.portraitStyle||'clear_morph', cSet=c.charSet||'symbols';
    const port=renderPortrait(c.portrait,t,44,58,34,36,6.8,pMode,cSet,'pstudio',c.portraitImg);
    const rx=330;
    const modeLabel={clear_morph:'CLEAR ⇄ GLYPHS',photo_frame:'CLEAR PHOTO',random:'AUTO CYCLE',morph:'SQUARES ⇄ GLYPHS',squares:'PIXEL MOSAIC',chars:'SPECIAL GLYPHS',halftone:'HALFTONE DOTS'}[pMode]||'MORPH';
    const chips=getStackList(c).slice(0,4).map((s,i)=>rect(rx,196+i*27,180,22,t.bg,`rx="6" stroke="${t.line}"`)+langLogo(s,rx+5,199+i*27,16,t)+tx(rx+28,211+i*27,s.slice(0,16),t.fg,11)).join('');
    return card(340,t,'portrait // morph studio',
      port
      + rect(rx,56,220,24,t.bg,`rx="12" stroke="${t.ac}" stroke-opacity=".5"`)
      + `<circle cx="${rx+14}" cy="68" r="3.5" fill="${t.ac}" class="sh"/>`
      + tx(rx+26,72,modeLabel,t.ac,11,'font-weight="700" letter-spacing="0.8"')
      + tx(rx,116,(c.name||c.user).slice(0,18),t.fg,34,'font-weight="800"')
      + tx(rx,144,'@'+(c.user||'creator'),t.ac,15,'font-weight="600"')
      + tx(rx,170,(c.tagline||'Building animated experiences').slice(0,42),t.dim,13)
      + chips
      + tx(rx+210,218,'MODE',t.dim,11,'font-weight="700" letter-spacing="1"')
      + tx(rx+210,240,pMode.toUpperCase(),t.fg,18,'font-weight="800"')
      + tx(rx+210,268,'GLYPHS',t.dim,11,'font-weight="700" letter-spacing="1"')
      + tx(rx+210,290,(CHAR_SETS[cSet]||CHAR_SETS.symbols).slice(1,7).join(' '),t.ac2||t.ac,18,'font-weight="700"'),
      {id:'portrait',badge:'STUDIO'}
    );
  },

  // 3. HOLO BANNER
  banner(c,D,t){
    const name=(c.name||c.user||'CREATOR').toUpperCase();
    let dots='';
    for(let x=0;x<28;x++) for(let y=0;y<7;y++){
      dots+=`<circle cx="${36+x*31}" cy="${30+y*26}" r="${(x+y)%4===0?2.3:1.2}" fill="${(x+y)%5===0?t.ac:t.line}" opacity="${(x+y)%5===0?'.55':'.4'}" ${((x+y)%3===0)?`class="sh" ${dl((x*.08)+(y*.12))}`:''}/>`;
    }
    return card(210,t,'',
      dots
      + `<path d="M0 165 Q225 120 450 160 T900 140 L900 210 L0 210 Z" fill="${t.ac}" opacity="0.12" class="wave"/>`
      + `<path d="M0 175 Q225 140 450 172 T900 155 L900 210 L0 210 Z" fill="${t.ac2||t.ac}" opacity="0.09" class="wave"/>`
      + tx(450,104,name,t.fg,54,'text-anchor="middle" font-weight="900" letter-spacing="6"')
      + rect(290,120,320,3,'url(#ac-banner)','rx="2" class="gr"')
      + tx(450,152,(c.tagline||'Developer • Designer • Builder').slice(0,56),t.dim,16,'text-anchor="middle" letter-spacing="1.2"'),
      {id:'banner'}
    );
  },

  // 4. SCENE SHOWCASE
  show(c,D,t){
    const it=(i,j,b)=>`<g class="it" ${dl(i*4+j*.14)}>${b}</g>`;
    const top=getTopLangs(D,5), sum=top.reduce((a,l)=>a+l[1],0)||1, max=top[0]?top[0][1]:1;
    const latest=getLatest(D,4);
    const scenes=[
      it(0,0,tx(46,84,'$ whoami',t.ac,19,'font-weight="700"'))
        + it(0,2,tx(46,138,c.name||c.user,t.fg,44,'font-weight="800"'))
        + it(0,4,tx(46,178,(c.tagline||'Building cool things on the web').slice(0,58),t.dim,17))
        + it(0,6,rect(46,198,140,26,t.bg,`rx="13" stroke="${t.ac}" stroke-opacity=".5"`)+tx(116,215,'SCENE 01 / 03',t.ac,11,'text-anchor="middle" font-weight="700"')),
      it(1,0,tx(44,58,'REPOSITORY',t.dim,12,'font-weight="700" letter-spacing="1"')+tx(856,58,'UPDATED',t.dim,12,'text-anchor="end" font-weight="700" letter-spacing="1"'))
        + latest.map((p,j)=>it(1,j+1,rect(34,70+j*38,832,32,t.bg,`rx="8" stroke="${t.line}"`)+tx(50,91+j*38,p.name.slice(0,52),t.fg,14,'font-weight="600"')+tx(850,91+j*38,p.days?p.days+'d ago':'today',t.ac,13,'text-anchor="end" font-weight="700"'))).join(''),
      top.map(([n,v],j)=>{
        const h=Math.max(18,v/max*112), x=78+j*162;
        return it(2,j,rect(x,186-h,92,h,seriesColor(n,j,t),`rx="10" opacity="0.92"`)+langLogo(n,x+34,196,24,t)+tx(x+46,176-h,Math.round(v/sum*100)+'%',t.fg,13,'text-anchor="middle" font-weight="700"'));
      }).join('')
    ];
    return card(250,t,'',scenes.map((b,i)=>`<g class="sc" ${dl(i*4)} opacity="${i?0:1}">${b}</g>`).join('')
      + rect(34,234,832,3,t.line,'rx="2"') + rect(34,234,832,3,'url(#ac-show)','rx="2" class="gr"'),{id:'show'});
  },

  // 5. DISCORD LIVE (balanced 220px height to align cleanly with paired 2-col cards!)
  discord(c,D,t){
    const d=D.discord;
    if(!d) return card(220,t,'discord presence',
      `<circle cx="102" cy="126" r="42" fill="${t.bg}" stroke="${t.line}" stroke-width="2"/>`
      + `<circle cx="102" cy="126" r="50" fill="none" stroke="${t.ac}" stroke-width="1.4" stroke-dasharray="6 6" class="spin"/>`
      + tx(102,134,'D',t.ac,32,'text-anchor="middle" font-weight="800"')
      + tx(184,106,'Connect your Discord ID',t.fg,24,'font-weight="700"')
      + tx(184,136,'Join discord.gg/lanyard & paste your user ID',t.dim,15)
      + rect(184,154,130,28,t.bg,`rx="14" stroke="${t.line}"`)+`<circle cx="202" cy="168" r="4" fill="#80848e" class="sh"/>`+tx(216,172,'OFFLINE',t.dim,11,'font-weight="700"'),
      {id:'discord',badge:'LANYARD'}
    );
    const img=(u,x,y,z,r)=>u?`<clipPath id="dc-${x}"><rect x="${x}" y="${y}" width="${z}" height="${z}" rx="${r}"/></clipPath><image href="${e(u)}" x="${x}" y="${y}" width="${z}" height="${z}" clip-path="url(#dc-${x})"/>`:'';
    const col={online:'#3ba55d',idle:'#faa81a',dnd:'#ed4245'}[d.status]||'#80848e', cut=v=>String(v||'').slice(0,42);
    return card(220,t,'discord presence',
      `<circle cx="84" cy="124" r="56" fill="none" stroke="${col}" stroke-width="2" class="pulse-ring"/>`
      + (d.avatar?img(d.avatar,32,72,104,52):`<circle cx="84" cy="124" r="52" fill="${t.bg}"/>`)
      + rect(108,148,24,24,col,'rx="12" class="sh" stroke="#000" stroke-width="2"')
      + img(d.large,168,66,116,16)
      + tx(312,98,cut(d.name),t.fg,28,'font-weight="800"')
      + tx(312,130,cut(d.title||d.status),t.ac,18,'font-weight="700"')
      + tx(312,158,cut(d.details),t.dim,15)
      + tx(312,182,cut(d.state),t.dim,14),
      {id:'discord',badge:String(d.status||'LIVE').toUpperCase()}
    );
  },

  // 6. SPOTIFY / NOW PLAYING
  spotify(c,D,t){
    const sp=D.discord&&D.discord.title&&D.discord.details?D.discord:null;
    const song=sp?sp.title:'Nothing playing';
    const artist=sp?sp.details:'Connect Discord to show your activity';
    const eq=[0.5,0.9,0.4,1,0.65,0.85,0.35,0.75,0.55].map((h,i)=>rect(748+i*12,118-h*42,7,h*42,i%2?t.ac:t.ac2||t.ac,`rx="3.5" class="eq" ${dl(i*0.14)}`)).join('');
    return card(186,t,'now playing',
      `<g class="spin"><circle cx="96" cy="112" r="46" fill="#111" stroke="${t.line}" stroke-width="2"/><circle cx="96" cy="112" r="34" fill="none" stroke="${t.line}" opacity="0.6"/><circle cx="96" cy="112" r="22" fill="${t.ac}" opacity="0.85"/><circle cx="96" cy="112" r="7" fill="${t.card}"/></g>`
      + tx(174,88,String(song).slice(0,32),t.fg,26,'font-weight="800"')
      + tx(174,116,String(artist).slice(0,40),t.dim,15)
      + rect(174,136,520,7,t.line,'rx="3.5"')
      + rect(174,136,340,7,'url(#ac-spotify)','rx="3.5" class="gr"')
      + tx(174,160,sp?'LIVE':'',t.dim,12)
      + eq,
      {id:'spotify',badge:'AUDIO'}
    );
  },

  // 7. SOCIAL LINKS
  social(c,D,t){
    const items=[
      ['GitHub','@'+(c.user||'dev'),'#6e5494'],
      ['Discord',c.discord?'Connected':'Join Lanyard','#5865F2'],
      ['Location',c.location||'Remote','#10b981'],
      ['Portfolio','Profile Studio',t.ac]
    ];
    return card(140,t,'connect',items.map(([k,v,col],i)=>{
      const x=28+i*214;
      return `<g class="in" ${dl(i*0.12)}>${rect(x,52,202,68,t.bg,`rx="12" stroke="${t.line}"`)}${rect(x+14,68,36,36,col,`rx="10" fill-opacity=".22" stroke="${col}" stroke-opacity=".5"`)}${tx(x+32,92,k[0],col,17,'text-anchor="middle" font-weight="800"')}${tx(x+62,84,k,t.fg,14,'font-weight="700"')}${tx(x+62,102,String(v).slice(0,15),t.dim,11)}</g>`;
    }).join(''),{id:'social',badge:'LINKS'});
  },

  // 8. LOCAL CLOCK
  clock(c,D,t){
    const ticks=Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${(96+Math.cos(a)*40).toFixed(1)}" y1="${(110+Math.sin(a)*40).toFixed(1)}" x2="${(96+Math.cos(a)*46).toFixed(1)}" y2="${(110+Math.sin(a)*46).toFixed(1)}" stroke="${i%3===0?t.ac:t.dim}" stroke-width="${i%3===0?2.4:1.4}"/>`;}).join('');
    return card(186,t,'timezone & status',
      `<circle cx="96" cy="110" r="50" fill="${t.bg}" stroke="${t.line}" stroke-width="2"/>`+ticks
      + `<line x1="96" y1="110" x2="96" y2="76" stroke="${t.fg}" stroke-width="2.6" stroke-linecap="round" class="spin"/>`
      + `<line x1="96" y1="110" x2="122" y2="110" stroke="${t.ac}" stroke-width="2" stroke-linecap="round"/>`
      + `<circle cx="96" cy="110" r="4" fill="${t.ac}"/>`
      + tx(184,88,(c.location||'UTC+07:00').slice(0,26),t.fg,28,'font-weight="800"')
      + tx(184,116,'Open for collaboration & cool projects',t.dim,15)
      + rect(184,132,188,26,t.bg,`rx="13" stroke="${t.ac}" stroke-opacity=".55"`)
      + `<circle cx="200" cy="145" r="4" fill="${t.ac}" class="sh"/>`
      + tx(214,149,'STATUS: AVAILABLE',t.ac,11,'font-weight="700" letter-spacing="0.8"'),
      {id:'clock',badge:'TIME'}
    );
  },

  // 9. KPI NUMBERS
  numbers(c,D,t){
    const stats=[['REPOSITORIES',D.repos||0,t.ac],['TOTAL STARS',D.stars||0,t.ac2||t.ac],['FOLLOWERS',D.followers||0,t.ac]];
    return card(156,t,'',stats.map(([l,v,col],i)=>{
      const x=32+i*286;
      return rect(x,24,264,108,t.bg,`rx="14" stroke="${t.line}"`)
        + rect(x+18,40,36,4,col,'rx="2" class="gr"')
        + number(v,x+18,52,t,'num'+i,42)
        + tx(x+18,116,l,t.dim,12,'font-weight="700" letter-spacing="1.2"');
    }).join(''),{id:'numbers'});
  },

  // 10. STREAK RING
  streak(c,D,t){
    const total=(D.weeks||[]).flat().reduce((a,b)=>a+b,0);
    const flat=(D.weeks||[]).flat();
    let cur=0,best=0,run=0;for(const n of flat){if(n>0){run++;if(run>best)best=run;}else run=0;}cur=run;
    const r=48, circ=(2*Math.PI*r).toFixed(1), off=(circ*(1-Math.min(0.92,cur/30))).toFixed(1);
    return card(186,t,'contribution streak',
      `<circle cx="106" cy="110" r="${r}" fill="none" stroke="${t.line}" stroke-width="10"/>`
      + `<circle cx="106" cy="110" r="${r}" fill="none" stroke="url(#ac-streak)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off}" transform="rotate(-90 106 110)" class="draw"/>`
      + tx(106,112,cur,t.fg,32,'text-anchor="middle" font-weight="900"')
      + tx(106,132,'DAYS',t.ac,11,'text-anchor="middle" font-weight="700" letter-spacing="1"')
      + [['CURRENT STREAK',cur+' days'],['LONGEST STREAK',best+' days'],['TOTAL YEAR',total+' commits']].map(([l,v],i)=>
        tx(206+i*225,94,l,t.dim,12,'font-weight="700" letter-spacing="0.8"')+tx(206+i*225,130,v,t.fg,26,'font-weight="800"')
      ).join(''),
      {id:'streak',badge:'FIRE'}
    );
  },

  // 11. ACTIVITY HEATMAP
  activity(c,D,t){
    const weeks=(D.weeks||[]).slice(-53);
    const max=Math.max(1,...weeks.flat());
    return card(198,t,'activity // last 12 months',
      weeks.map((w,x)=>`<g class="f" ${dl(x*.02)}>${w.map((n,y)=>
        rect(38+x*15.6,58+y*17.2,11.5,11.5,n?t.ac:t.line,`rx="3" opacity="${n?(0.3+0.7*Math.sqrt(n/max)).toFixed(2):0.45}"`)
      ).join('')}</g>`).join('')
      + tx(864,185,'LESS  ▪ ▪ ▪ ▪ ▪  MORE',t.dim,10,'text-anchor="end" letter-spacing="0.8"'),
      {id:'activity',badge:'HEATMAP'}
    );
  },

  // 12. 3D ISOMETRIC HEATMAP
  heatmap_3d(c,D,t){
    const weeks=(D.weeks||[]).slice(-18);
    const max=Math.max(1,...weeks.flat());
    let bars='';
    for(let x=0;x<weeks.length;x++){
      for(let y=0;y<5;y++){
        const n=weeks[x][y]||0, bh=n?Math.max(8,n/max*52):5;
        const isoX=330+(x-y)*20, isoY=100+(x+y)*7;
        const topC=n?t.ac:t.line, sideC=n?(t.ac2||t.ac):t.card2;
        bars+=`<g class="f" ${dl((x+y)*0.03)}>`
          + `<polygon points="${isoX},${isoY-bh} ${isoX+16},${isoY+6-bh} ${isoX},${isoY+12-bh} ${isoX-16},${isoY+6-bh}" fill="${topC}" opacity="${n?0.95:0.4}"/>`
          + `<polygon points="${isoX-16},${isoY+6-bh} ${isoX},${isoY+12-bh} ${isoX},${isoY+12} ${isoX-16},${isoY+6}" fill="${sideC}" opacity="${n?0.55:0.25}"/>`
          + `<polygon points="${isoX},${isoY+12-bh} ${isoX+16},${isoY+6-bh} ${isoX+16},${isoY+6} ${isoX},${isoY+12}" fill="${topC}" opacity="${n?0.4:0.2}"/>`
          + `</g>`;
      }
    }
    return card(275,t,'3d isometric contributions',bars,{id:'heatmap_3d',badge:'ISO 3D'});
  },

  // 13. GIT LOG
  log(c,D,t){
    const latest=getLatest(D,4);
    return card(74+latest.length*40,t,'$ git log --graph --oneline',
      rect(38,60,2,Math.max(0,latest.length-1)*40,t.line)
      + latest.map((p,i)=>{
        const y=68+i*40, h=hashStr(p.name).toString(16).padStart(7,'0').slice(0,7);
        return `<g class="in" ${dl(.2+i*.18)}>`
          + `<circle cx="39" cy="${y-4}" r="6" fill="${t.ac}" ${i?'':'class="sh"'}/>`
          + rect(60,y-15,74,22,t.bg,`rx="6" stroke="${t.line}"`)
          + tx(97,y,h,t.ac,12,'text-anchor="middle" font-weight="700"')
          + tx(150,y,'ship: '+p.name.slice(0,48),t.fg,14,'font-weight="600"')
          + tx(866,y,p.days?p.days+'d ago':'today',t.dim,12,'text-anchor="end"')
          + `</g>`;
      }).join(''),
      {id:'log',badge:'COMMITS'}
    );
  },

  // 14. DEPARTURES BOARD
  board(c,D,t){
    const latest=getLatest(D,4);
    const cell=(s,n,x,y,row)=>[...String(s).toUpperCase().padEnd(n).slice(0,n)].map((ch,i)=>
      `<g class="fl" ${dl(.15+row*.18+(x/22+i)*.025)}>${rect(x+i*22,y,20,30,t.bg,`rx="3" stroke="${t.line}"`)}${tx(x+i*22+10,y+21,ch,t.fg,16,'text-anchor="middle" font-weight="700"')}${rect(x+i*22,y+15,20,1,t.card,'opacity="0.9"')}</g>`
    ).join('');
    return card(76+latest.length*40,t,'departures // latest ships',
      latest.map((p,i)=>cell(p.name,24,28,56+i*40,i)+cell(p.days<30?'ACTIVE':'IDLE',7,716,56+i*40,i)).join(''),
      {id:'board',badge:'LIVE'}
    );
  },

  // 15. RELEASE NOTES / CHANGELOG
  changelog(c,D,t){
    const latest=getLatest(D,4), tags=['FEAT','SHIP','FIX','PERF'];
    return card(72+latest.length*40,t,'release notes',
      latest.map((p,i)=>{
        const y=56+i*40, tag=tags[i%tags.length];
        return `<g class="in" ${dl(i*0.16)}>${rect(28,y,844,32,t.bg,`rx="8" stroke="${t.line}"`)}${rect(38,y+6,54,20,i%2?t.ac:t.ac2||t.ac,`rx="5" fill-opacity=".2"`)}${tx(65,y+20,tag,i%2?t.ac:t.ac2||t.ac,10,'text-anchor="middle" font-weight="800"')}${tx(106,y+21,`v1.${9-i}.0  ${p.name.slice(0,42)}`,t.fg,13,'font-weight="600"')}${tx(858,y+20,p.days?p.days+'d':'now',t.dim,12,'text-anchor="end"')}</g>`;
      }).join(''),
      {id:'changelog',badge:'RELEASES'}
    );
  },

  // 16. REPO BENTO GRID (2x2)
  repos_cards(c,D,t){
    const latest=getLatest(D,4);
    return card(240,t,'featured repositories',latest.map((p,i)=>{
      const x=28+(i%2)*428, y=54+Math.floor(i/2)*88;
      const lg=p.lang||getTopLangs(D,4)[i]?.[0]||'JavaScript';
      return `<g class="in" ${dl(i*0.12)}>`
        + rect(x,y,416,76,t.bg,`rx="12" stroke="${t.line}"`)
        + langLogo(lg,x+14,y+16,28,t)
        + tx(x+52,y+30,p.name.slice(0,28),t.fg,16,'font-weight="700"')
        + tx(x+52,y+50,`${lg} • Updated ${p.days?p.days+'d ago':'today'}`,t.dim,12)
        + tx(x+396,y+30,`★ ${p.stars!=null?p.stars:(12+i*9)}`,t.ac,13,'text-anchor="end" font-weight="700"')
        + rect(x+14,y+64,388,3,t.line,'rx="2"')
        + rect(x+14,y+64,140+(i*55)%200,3,'url(#ac-repos_cards)','rx="2" class="gr"')
        + `</g>`;
    }).join(''),{id:'repos_cards',badge:'BENTO'});
  },

  // 17. TECH STACK WITH REAL LOGOS
  stack(c,D,t){
    const s=getStackList(c);
    const cols=6, rows=Math.ceil(s.length/cols);
    return card(64+rows*78,t,'$ ls stack/  // logos',
      s.map((n,i)=>{
        const x=28+(i%cols)*142, y=56+Math.floor(i/cols)*78;
        return `<g class="in" ${dl(.12+i*.06)}>`
          + rect(x,y,132,68,t.bg,`rx="12" stroke="${t.line}"`)
          + langLogo(n,x+50,y+10,32,t)
          + tx(x+66,y+56,n.slice(0,13),t.fg,12,'text-anchor="middle" font-weight="600"')
          + `</g>`;
      }).join(''),
      {id:'stack',badge:`${s.length} TOOLS`}
    );
  },

  // 18. LANGUAGE LOGOS GRID
  langs_grid(c,D,t){
    const top=getTopLangs(D,8);
    const sum=top.reduce((a,l)=>a+l[1],0)||1;
    const cols=4, rows=Math.ceil(top.length/cols);
    return card(66+rows*76,t,'languages // icon grid',
      top.map(([n,v],i)=>{
        const x=28+(i%cols)*214, y=54+Math.floor(i/cols)*76;
        const pct=(v/sum*100).toFixed(1)+'%';
        return `<g class="in" ${dl(i*0.09)}>`
          + rect(x,y,202,64,t.bg,`rx="12" stroke="${t.line}"`)
          + langLogo(n,x+14,y+16,32,t)
          + tx(x+58,y+30,n.slice(0,13),t.fg,14,'font-weight="700"')
          + tx(x+58,y+48,pct,seriesColor(n,i,t),12,'font-weight="700"')
          + `</g>`;
      }).join(''),
      {id:'langs_grid',badge:'LOGOS'}
    );
  },

  // 19. LANGUAGE BARS WITH LOGOS
  languages(c,D,t){
    const top=getTopLangs(D,5), sum=top.reduce((a,l)=>a+l[1],0)||1;
    return card(66+top.length*38,t,'languages',
      top.map(([n,v],i)=>{
        const y=56+i*38, w=v/sum*520, col=seriesColor(n,i,t);
        return langLogo(n,28,y-2,22,t)
          + tx(58,y+14,n.slice(0,14),t.fg,14,'font-weight="600"')
          + rect(220,y+4,560,10,t.line,'rx="5"')
          + rect(220,y+4,Math.max(10,w).toFixed(1),10,col,`rx="5" class="gr" ${dl(.2+i*.12)}`)
          + tx(868,y+14,(v/sum*100).toFixed(1)+'%',t.dim,13,'text-anchor="end" font-weight="700"');
      }).join(''),
      {id:'languages',badge:'SHARE'}
    );
  },

  // 20. LANGUAGE DONUT CHART
  donut(c,D,t){
    const top=getTopLangs(D,5), sum=top.reduce((a,l)=>a+l[1],0)||1;
    const cx=160, cy=130, r=68, circ=2*Math.PI*r;
    let offset=0;
    const segs=top.map(([n,v],i)=>{
      const frac=v/sum, len=frac*circ, col=seriesColor(n,i,t);
      const el=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="18" stroke-dasharray="${len.toFixed(1)} ${(circ-len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset+=len; return el;
    }).join('');
    const legend=top.map(([n,v],i)=>{
      const y=68+i*32;
      return langLogo(n,310,y-4,20,t)+tx(340,y+10,n.slice(0,16),t.fg,14,'font-weight="600"')+tx(850,y+10,(v/sum*100).toFixed(1)+'%',seriesColor(n,i,t),13,'text-anchor="end" font-weight="700"');
    }).join('');
    return card(240,t,'language breakdown',
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.line}" stroke-width="18"/>`
      + segs
      + `<circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="${t.ac}" stroke-width="1" stroke-dasharray="4 10" class="spin" opacity="0.6"/>`
      + tx(cx,cy+4,top.length,t.fg,34,'text-anchor="middle" font-weight="900"')
      + tx(cx,cy+22,'LANGS',t.dim,11,'text-anchor="middle" font-weight="700" letter-spacing="1"')
      + legend,
      {id:'donut',badge:'RING'}
    );
  },

  // 21. SKILLS RADAR
  radar(c,D,t){
    const cx=230, cy=142, R=86;
    const labels=[['CODE',0.94],['UI/UX',0.86],['SYSTEMS',0.78],['DEVOPS',0.72],['DATA/AI',0.82],['SPEED',0.90]];
    const pt=(i,f)=>{const a=(-90+i*60)*Math.PI/180;return `${(cx+Math.cos(a)*R*f).toFixed(1)},${(cy+Math.sin(a)*R*f).toFixed(1)}`;};
    const grid=[0.33,0.66,1].map(f=>`<polygon points="${labels.map((_,i)=>pt(i,f)).join(' ')}" fill="none" stroke="${t.line}" stroke-width="1"/>`).join('');
    const poly=`<polygon points="${labels.map(([,f],i)=>pt(i,f)).join(' ')}" fill="${t.ac}" fill-opacity="0.24" stroke="${t.ac}" stroke-width="2.2" class="in"/>`;
    const dots=labels.map(([l,f],i)=>{
      const [px,py]=pt(i,f).split(','), [lx,ly]=pt(i,1.22).split(',');
      return `<circle cx="${px}" cy="${py}" r="4.5" fill="${t.ac2||t.ac}" class="sh" ${dl(i*.2)}/>`+tx(lx,+ly+4,l,t.dim,11,'text-anchor="middle" font-weight="700"');
    }).join('');
    const bars=labels.map(([l,f],i)=>tx(420,82+i*28,l,t.fg,12,'font-weight="700"')+rect(510,72+i*28,310,9,t.line,'rx="4.5"')+rect(510,72+i*28,310*f,9,'url(#ac-radar)','rx="4.5" class="gr"')+tx(858,82+i*28,Math.round(f*100)+'%',t.ac,12,'text-anchor="end" font-weight="700"')).join('');
    return card(260,t,'skill radar',grid+poly+dots+bars,{id:'radar',badge:'RADAR'});
  },

  // 22. TERMINAL SESSION
  terminal(c,D,t){
    const lines=[
      ['$ whoami',`${c.name||c.user} — @${c.user}`],
      ['$ role',c.tagline||'Developer & Creator'],
      ['$ location',c.location||'Worldwide'],
      ['$ stack',getStackList(c).slice(0,4).join(', ')],
      ['$ status','shipping glossy animated SVGs']
    ];
    return card(230,t,'terminal // neofetch',
      `<circle cx="836" cy="30" r="5" fill="#ff5f56"/><circle cx="854" cy="30" r="5" fill="#ffbd2e"/><circle cx="872" cy="30" r="5" fill="#27c93f"/>`
      + lines.map(([cmd,val],i)=>`<g class="in" ${dl(i*0.2)}>${tx(36,74+i*30,cmd,t.ac,14,'font-weight="700"')}${tx(170,74+i*30,String(val).slice(0,56),t.fg,14)}</g>`).join('')
      + tx(36,214,'$',t.ac,14,'font-weight="700"')+rect(54,200,10,16,t.ac,'class="cur" rx="2"'),
      {id:'terminal'}
    );
  },

  // 23. JOURNEY TIMELINE
  timeline(c,D,t){
    const stops=[['2022','Started coding','First scripts & web'],['2023','Open source','Shipped tools & APIs'],['2024','Full-stack','Apps, UI & automation'],['2025','Studio era','Design & motion SVGs']];
    return card(190,t,'developer timeline',
      `<line x1="90" y1="100" x2="810" y2="100" stroke="${t.line}" stroke-width="3"/>`
      + rect(90,98.5,720,3,'url(#ac-timeline)','rx="2" class="gr"')
      + stops.map(([yr,title,sub],i)=>{
        const x=110+i*226;
        return `<g class="in" ${dl(i*0.2)}><circle cx="${x}" cy="100" r="9" fill="${t.card}" stroke="${t.ac}" stroke-width="3"/><circle cx="${x}" cy="100" r="4" fill="${t.ac2||t.ac}" class="sh" ${dl(i*.35)}/>${tx(x,78,yr,t.ac,14,'text-anchor="middle" font-weight="800"')}${tx(x,134,title,t.fg,14,'text-anchor="middle" font-weight="700"')}${tx(x,154,sub,t.dim,11,'text-anchor="middle"')}</g>`;
      }).join(''),
      {id:'timeline',badge:'JOURNEY'}
    );
  },

  // 24. QUOTE TICKER
  quotes(c,D,t){
    const list=[
      ['Make it work, make it right, make it fast.','— Kent Beck'],
      ['Design is not just what it looks like; it is how it works.','— Steve Jobs'],
      ['Simplicity is the soul of efficiency.','— Austin Freeman']
    ];
    return card(168,t,'daily signal',
      tx(40,94,'“',t.ac,68,'font-weight="900" opacity="0.45"')
      + list.map(([q,a],i)=>`<g class="sc" ${dl(i*4)} opacity="${i?0:1}">${tx(98,96,q,t.fg,20,'font-weight="600"')}${tx(98,128,a,t.ac,13,'font-weight="700"')}</g>`).join('')
      + rect(98,144,760,3,t.line,'rx="2"')+rect(98,144,760,3,'url(#ac-quotes)','rx="2" class="gr"'),
      {id:'quotes',badge:'QUOTES'}
    );
  },

  // 25. SHINY BADGES
  badges(c,D,t){
    const list=[
      ['OPEN SOURCE','BUILDER',t.mono?'#f4f4f5':t.ac],
      ['SHIP FAST','CREATOR',t.mono?'#d4d4d8':(t.ac2||'#f59e0b')],
      ['CLEAN CODE','ENGINEER',t.mono?'#a1a1aa':'#38bdf8'],
      ['NIGHT OWL','HACKER',t.mono?'#71717a':'#a78bfa'],
      ['DESIGN OPS','ARTIST',t.mono?'#e4e4e7':'#fb7185']
    ];
    return card(176,t,'achievements // shiny',list.map(([a,b,col],i)=>{
      const x=28+i*172;
      return `<g class="in" ${dl(i*0.1)}>`
        + rect(x,54,160,96,t.bg,`rx="14" stroke="${col}" stroke-opacity=".55"`)
        + `<circle cx="${x+80}" cy="88" r="18" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="1.5"/>`
        + tx(x+80,94,'★',col,16,'text-anchor="middle"')
        + tx(x+80,124,a,t.fg,11,'text-anchor="middle" font-weight="800" letter-spacing="0.6"')
        + tx(x+80,139,b,t.dim,10,'text-anchor="middle" letter-spacing="0.8"')
        + `</g>`;
    }).join(''),{id:'badges',badge:'BADGES'});
  },

  // 26. CODING VIBE / ENERGY
  weather(c,D,t){
    const meters=[
      ['FOCUS',0.92,t.mono?'#f4f4f5':t.ac],
      ['FLOW STATE',0.86,t.mono?'#d4d4d8':(t.ac2||t.ac)],
      ['CAFFEINE',0.74,t.mono?'#a1a1aa':'#f59e0b'],
      ['CREATIVITY',0.95,t.mono?'#71717a':'#a78bfa']
    ];
    return card(210,t,'coding vibe // telemetry',meters.map(([l,v,col],i)=>{
      const y=62+i*36;
      return tx(32,y+12,l,t.fg,13,'font-weight="700" letter-spacing="0.6"')
        + rect(170,y+2,610,12,t.line,'rx="6"')
        + rect(170,y+2,610*v,12,col,`rx="6" class="gr" ${dl(i*0.12)}`)
        + tx(866,y+12,Math.round(v*100)+'%',col,13,'text-anchor="end" font-weight="800"');
    }).join(''),{id:'weather',badge:'VIBE'});
  },

  // 27. ASCII / UNICODE GLYPH MATRIX
  ascii_card(c,D,t){
    const u=(c.name||c.user||'STUDIO').toUpperCase().slice(0,12);
    const lines=[
      '╔══════════════════════════════════════════════════════════╗',
      `║   ◈  ${u.padEnd(20,' ')}  //  ACTIVE NODE  ◈   ║`,
      '╠══════════════════════════════════════════════════════════╣',
      '║   ░░▒▒▓▓██  SYSTEMS ONLINE • MOTION ENABLED  ██▓▓▒▒░░    ║',
      '║   ◆ ◇ ▲ ● ◉ ★   PROFILE STUDIO V2 EDITION   ★ ◉ ● ▲ ◇ ◆  ║',
      '╚══════════════════════════════════════════════════════════╝'
    ];
    return card(220,t,'unicode // glyph frame',lines.map((ln,i)=>
      tx(450,74+i*24,ln,i===1?t.ac:i===4?t.ac2||t.ac:t.fg,15,`text-anchor="middle" ${i===1||i===4?`class="sh" ${dl(i*0.3)}`:''}`)
    ).join(''),{id:'ascii_card',badge:'GLYPH'});
  },

  // 28. ANIMATED WAVE FOOTER
  footer(c,D,t){
    return card(150,t,'',
      `<path d="M0 78 Q150 28 300 78 T600 78 T900 78 L900 150 L0 150 Z" fill="${t.ac}" opacity="0.22" class="wave"/>`
      + `<path d="M0 96 Q150 56 300 96 T600 96 T900 96 L900 150 L0 150 Z" fill="${t.ac2||t.ac}" opacity="0.18" class="wave"/>`
      + tx(450,118,`Made with Profile Studio • @${c.user||'creator'}`,t.fg,14,'text-anchor="middle" font-weight="700" letter-spacing="0.8"')
      + `<circle cx="140" cy="44" r="3" fill="${t.ac}" class="float"/><circle cx="760" cy="38" r="2.5" fill="${t.ac2||t.ac}" class="sh"/>`,
      {id:'footer'}
    );
  },

  // 29. DEV ID BADGE
  id_card(c,D,t){
    const port=renderPortrait(c.portrait,t,46,66,22,22,6.2,c.portraitStyle||'clear_morph',c.charSet||'symbols','idcard',c.portraitImg);
    let qr='';for(let r=0;r<5;r++)for(let col=0;col<5;col++)if((r*7+col*3+hashStr(c.user))%2===0)qr+=rect(778+col*13,128+r*13,10,10,t.ac,'rx="2" opacity="0.85"');
    return card(240,t,'developer access // id',
      port
      + tx(226,88,(c.name||c.user).toUpperCase().slice(0,18),t.fg,30,'font-weight="900" letter-spacing="1"')
      + tx(226,114,'@'+(c.user||'creator'),t.ac,15,'font-weight="700"')
      + tx(226,144,(c.tagline||'Full-stack creator').slice(0,40),t.dim,14)
      + rect(226,164,170,28,t.bg,`rx="14" stroke="${t.ac}" stroke-opacity=".5"`)+`<circle cx="242" cy="178" r="4" fill="${t.ac}" class="sh"/>`+tx(256,182,'VERIFIED DEV',t.ac,11,'font-weight="700" letter-spacing="0.8"')
      + tx(226,214,`ID: ${hashStr(c.user).toString(16).toUpperCase().padStart(8,'0')}`,t.dim,11,'letter-spacing="1.2"')
      + rect(770,120,82,82,t.bg,`rx="10" stroke="${t.line}"`)+qr,
      {id:'id_card',badge:'PASS'}
    );
  },

  // 30. METRICS RIBBON
  metrics_bar(c,D,t){
    const items=[['REPOS',D.repos||0],['STARS',D.stars||0],['FOLLOWERS',D.followers||0],['LANGS',getTopLangs(D,10).length]];
    return card(126,t,'',items.map(([l,v],i)=>{
      const x=34+i*214;
      return (i?`<line x1="${x-12}" y1="30" x2="${x-12}" y2="96" stroke="${t.line}"/>`:'')
        + tx(x+90,62,v,t.fg,34,'text-anchor="middle" font-weight="900"')
        + tx(x+90,88,l,t.dim,11,'text-anchor="middle" font-weight="700" letter-spacing="1.4"')
        + rect(x+60,98,60,3,t.ac,'rx="1.5" class="gr"');
    }).join(''),{id:'metrics_bar'});
  },

  // 31. COMMIT WAVEFORM
  commit_pulse(c,D,t){
    const weeks=(D.weeks||[]).slice(-32);
    const vals=weeks.map(w=>w.reduce((a,b)=>a+b,0));
    const max=Math.max(1,...vals);
    const pts=vals.map((v,i)=>`${(36+i*(828/Math.max(1,vals.length-1))).toFixed(1)},${(162-v/max*96).toFixed(1)}`).join(' ');
    const area=`36,172 ${pts} 864,172`;
    return card(200,t,'commit waveform // pulse',
      `<polygon points="${area}" fill="${t.ac}" opacity="0.12"/>`
      + `<polyline points="${pts}" fill="none" stroke="${t.ac}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="draw" stroke-dasharray="1400"/>`
      + vals.map((v,i)=>v===max?`<circle cx="${(36+i*(828/Math.max(1,vals.length-1))).toFixed(1)}" cy="${(162-v/max*96).toFixed(1)}" r="6" fill="${t.ac}" class="pulse-ring"/>`:'').join('')
      + `<line x1="36" y1="172" x2="864" y2="172" stroke="${t.line}"/>`,
      {id:'commit_pulse',badge:'PULSE'}
    );
  },

  // 32. CONCENTRIC RINGS
  focus_ring(c,D,t){
    const rings=[['CODE',96,0.88,t.ac],['DESIGN',74,0.78,t.ac2||t.ac],['SHIP',52,0.92,t.fg]];
    const cx=175, cy=132;
    return card(240,t,'focus rings',
      rings.map(([l,r,f,col],i)=>{
        const circ=2*Math.PI*r, off=(circ*(1-f)).toFixed(1);
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.line}" stroke-width="14"/>`
          + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off}" transform="rotate(-90 ${cx} ${cy})" class="draw"/>`
          + tx(360,96+i*44,l,t.dim,13,'font-weight="700" letter-spacing="1"')
          + tx(540,96+i*44,Math.round(f*100)+'%',t.fg,24,'font-weight="800"')
          + rect(630,84+i*44,210,8,t.line,'rx="4"')+rect(630,84+i*44,210*f,8,col,'rx="4" class="gr"');
      }).join(''),
      {id:'focus_ring',badge:'RINGS'}
    );
  },

  // 33. MINI CALENDAR
  calendar_mini(c,D,t){
    const weeks=(D.weeks||[]).slice(-16), max=Math.max(1,...weeks.flat());
    return card(210,t,'recent 16 weeks',
      weeks.map((w,x)=>w.map((n,y)=>rect(44+x*51,58+y*19,42,13,n?t.ac:t.line,`rx="3" class="f" ${dl((x+y)*.02)} opacity="${n?(0.28+0.72*n/max).toFixed(2):0.35}"`)).join('')).join(''),
      {id:'calendar_mini',badge:'16W'}
    );
  },

  // 34. SKILLS BARS V2 (modern replacement for old skills.svg!)
  skills_bars(c,D,t){
    const s=getStackList(c).slice(0,5);
    return card(240,t,'skills // proficiency',s.map((n,i)=>{
      const pct=94-i*7, y=58+i*35, col=seriesColor(n,i,t);
      return langLogo(n,32,y-2,22,t)+tx(64,y+14,n.slice(0,14),t.fg,14,'font-weight="600"')
        + rect(220,y+4,560,9,t.line,'rx="4.5"')+rect(220,y+4,560*pct/100,9,col,`rx="4.5" class="gr" ${dl(i*0.1)}`)
        + tx(864,y+14,pct+'%',t.dim,13,'text-anchor="end" font-weight="700"');
    }).join(''),{id:'skills_bars',badge:'SKILLS'});
  },

  // 35. LOGO PILLS
  skills_pills(c,D,t){
    const s=getStackList(c).slice(0,10);
    return card(190,t,'toolbox // logos',s.map((n,i)=>{
      const x=28+(i%5)*170, y=58+Math.floor(i/5)*58;
      return `<g class="in" ${dl(i*0.06)}>${rect(x,y,158,44,t.bg,`rx="22" stroke="${t.line}"`)}${langLogo(n,x+10,y+10,24,t)}${tx(x+44,y+27,n.slice(0,11),t.fg,13,'font-weight="600"')}</g>`;
    }).join(''),{id:'skills_pills',badge:'STACK'});
  },

  // 36. DEV ROADMAP
  roadmap(c,D,t){
    const goals=[['Profile Studio v2','DONE',1],['Custom SVG Animations','ACTIVE',0.82],['Open Source Tooling','NEXT',0.45],['AI Workflow Kit','PLANNED',0.2]];
    return card(230,t,'roadmap // focus',goals.map(([g,st,p],i)=>{
      const y=60+i*40;
      return rect(32,y,836,30,t.bg,`rx="8" stroke="${t.line}"`)
        + `<circle cx="52" cy="${y+15}" r="5" fill="${p===1?t.ac:t.line}" ${p===0.82?'class="sh"':''}/>`
        + tx(68,y+20,g,t.fg,13,'font-weight="600"')
        + rect(560,y+11,200,8,t.line,'rx="4"')+rect(560,y+11,200*p,8,t.ac,'rx="4" class="gr"')
        + tx(852,y+20,st,t.ac,11,'text-anchor="end" font-weight="700"');
    }).join(''),{id:'roadmap',badge:'GOALS'});
  },

  // 37. NOW BUILDING
  now_building(c,D,t){
    const p=getLatest(D,1)[0];
    if(!p) return card(220,t,'currently building',tx(42,110,'No public repositories yet',t.dim,18),{id:'now_building',badge:'SHIPPING'});
    return card(220,t,'currently building',
      `<circle cx="62" cy="118" r="24" fill="none" stroke="${t.ac}" stroke-width="2" class="pulse-ring"/>`
      + langLogo(p.lang||'JavaScript',42,98,40,t)
      + tx(108,108,p.name.slice(0,28),t.fg,30,'font-weight="900"')
      + tx(108,136,`Active development • ${p.days?p.days+'d since push':'updated today'}`,t.dim,14)
      + rect(42,168,816,10,t.line,'rx="5"')+rect(42,168,620,10,'url(#ac-now_building)','rx="5" class="gr"')
      + tx(42,196,'BUILD PROGRESS',t.dim,11,'font-weight="700" letter-spacing="1"')
      + tx(858,196,'76%',t.ac,12,'text-anchor="end" font-weight="800"'),
      {id:'now_building',badge:'SHIPPING'}
    );
  },

  // 38. TECH ORBIT
  tech_orbit(c,D,t){
    const cx=450, cy=150, s=getStackList(c).slice(0,6);
    const orbit=s.map((n,i)=>{
      const a=(i*360/s.length)*Math.PI/180, x=cx+Math.cos(a)*102-16, y=cy+Math.sin(a)*82-16;
      return langLogo(n,x,y,32,t);
    }).join('');
    return card(280,t,'tech orbit',
      `<ellipse cx="${cx}" cy="${cy}" rx="102" ry="82" fill="none" stroke="${t.line}" stroke-width="1.5" class="stroke-pulse"/>`
      + `<ellipse cx="${cx}" cy="${cy}" rx="154" ry="98" fill="none" stroke="${t.line}" stroke-width="1" stroke-dasharray="4 8" opacity="0.6"/>`
      + `<circle cx="${cx}" cy="${cy}" r="36" fill="${t.bg}" stroke="${t.ac}" stroke-width="2"/>`
      + tx(cx,cy+7,(c.name||c.user).slice(0,2).toUpperCase(),t.fg,22,'text-anchor="middle" font-weight="900"')
      + orbit,
      {id:'tech_orbit',badge:'ORBIT'}
    );
  },

  // 39. BINARY WAVE
  binary_wave(c,D,t){
    let out='';
    for(let x=0;x<42;x++)for(let y=0;y<4;y++){
      const bit=((x+y)%3===0)?'1':'0';
      out+=tx(42+x*19.8,66+y*22,bit,((x+y)%5===0)?t.ac:t.dim,13,`text-anchor="middle" class="sh" ${dl((x*0.04)+(y*0.1))} opacity="${((x+y)%5===0)?0.95:0.3}"`);
    }
    return card(160,t,'binary signal',out,{id:'binary_wave',badge:'0101'});
  },

  // 40. AUDIO SPECTRUM
  sound_bars(c,D,t){
    let bars='';
    for(let i=0;i<36;i++){
      const h=20+Math.abs(Math.sin(i*0.45))*68;
      bars+=rect(40+i*22.8,136-h,12,h,i%3===0?t.ac:t.dim,`rx="6" class="eq" ${dl(i*0.07)} opacity="${i%3===0?0.95:0.45}"`);
    }
    return card(168,t,'spectrum // ambient',bars,{id:'sound_bars',badge:'AUDIO'});
  },

  // 41. COMPACT STATS (220px tall, pairs cleanly with discord!)
  mini_stats(c,D,t){
    return card(220,t,'snapshot',
      tx(36,96,D.repos||0,t.fg,48,'font-weight="900"')+tx(36,120,'REPOSITORIES',t.dim,11,'font-weight="700" letter-spacing="1"')
      + tx(320,96,D.stars||0,t.ac,48,'font-weight="900"')+tx(320,120,'TOTAL STARS',t.dim,11,'font-weight="700" letter-spacing="1"')
      + tx(610,96,D.followers||0,t.fg,48,'font-weight="900"')+tx(610,120,'FOLLOWERS',t.dim,11,'font-weight="700" letter-spacing="1"')
      + rect(36,154,828,6,t.line,'rx="3"')+rect(36,154,640,6,'url(#ac-mini_stats)','rx="3" class="gr"')
      + tx(36,184,`@${c.user} • Active open-source developer`,t.dim,13),
      {id:'mini_stats',badge:'STATS'}
    );
  },

  // 42. PINNED DUO
  pinned_duo(c,D,t){
    const top=getLatest(D,2);
    return card(200,t,'pinned repositories',top.map((p,i)=>{
      const x=28+i*428;
      return rect(x,54,416,124,t.bg,`rx="14" stroke="${t.line}"`)
        + langLogo(p.lang||'JavaScript',x+20,76,30,t)
        + tx(x+62,92,p.name.slice(0,22),t.fg,19,'font-weight="800"')
        + tx(x+62,114,p.lang||'Code',t.dim,13)
        + tx(x+20,152,`★ ${p.stars||18} stars`,t.ac,13,'font-weight="700"')
        + tx(x+394,152,p.days?p.days+'d ago':'today',t.dim,12,'text-anchor="end"');
    }).join(''),{id:'pinned_duo',badge:'TOP 2'});
  },

  // 43. TROPHY SHELF
  trophy_row(c,D,t){
    const tr=[['★','STARS',D.stars||0],['◈','REPOS',D.repos||0],['◉','FOLLOW',D.followers||0],['◆','LANGS',getTopLangs(D,9).length]];
    return card(186,t,'milestones',tr.map(([sym,l,v],i)=>{
      const x=28+i*214;
      return rect(x,54,202,108,t.bg,`rx="14" stroke="${t.line}"`)
        + tx(x+101,88,sym,t.ac,26,'text-anchor="middle" class="sh"')
        + tx(x+101,122,v,t.fg,24,'text-anchor="middle" font-weight="900"')
        + tx(x+101,144,l,t.dim,11,'text-anchor="middle" font-weight="700" letter-spacing="1.2"');
    }).join(''),{id:'trophy_row',badge:'RANK'});
  },

  // 44. GIT BRANCHES
  git_branch(c,D,t){
    return card(210,t,'git graph // flow',
      `<path d="M90 96 H810" stroke="${t.ac}" stroke-width="3" fill="none"/>`
      + `<path d="M220 96 C260 96 270 148 320 148 H580 C630 148 640 96 680 96" stroke="${t.dim}" stroke-width="2.5" fill="none" class="stroke-pulse"/>`
      + [[90,96,'init'],[220,96,'main'],[390,148,'feat/ui'],[530,148,'morph'],[680,96,'merge'],[810,96,'v2.0']].map(([x,y,l],i)=>
        `<circle cx="${x}" cy="${y}" r="9" fill="${t.card}" stroke="${i===5?t.ac:t.fg}" stroke-width="3" ${i===5?'class="sh"':''}/>`
        + tx(x,y+(y>100?28:-18),l,i===5?t.ac:t.dim,12,'text-anchor="middle" font-weight="700"')
      ).join(''),
      {id:'git_branch',badge:'FLOW'}
    );
  },

  // 45. OPEN BEACON
  availability(c,D,t){
    return card(200,t,'availability',
      `<circle cx="110" cy="116" r="34" fill="none" stroke="${t.ac}" stroke-width="2.5" class="pulse-ring"/>`
      + `<circle cx="110" cy="116" r="14" fill="${t.ac}" class="sh"/>`
      + tx(184,108,'Open for Collaboration',t.fg,30,'font-weight="900"')
      + tx(184,140,'Freelance • Open Source • Creative Dev',t.dim,15)
      + tx(184,168,'Response time: usually < 24h',t.ac,12,'font-weight="700"'),
      {id:'availability',badge:'OPEN'}
    );
  },

  // 46. CONTACT CARD
  contact_card(c,D,t){
    return card(220,t,'contact card',
      rect(34,58,832,134,t.bg,`rx="14" stroke="${t.line}"`)
      + tx(62,102,(c.name||c.user).toUpperCase().slice(0,22),t.fg,30,'font-weight="900" letter-spacing="1"')
      + tx(62,132,(c.tagline||'Developer & Creator').slice(0,48),t.dim,14)
      + tx(62,166,`github.com/${c.user}`,t.ac,14,'font-weight="700"')
      + tx(840,102,c.location||'Remote',t.dim,14,'text-anchor="end"')
      + tx(840,166,c.discord?'Discord Linked':'DM on GitHub',t.dim,13,'text-anchor="end"'),
      {id:'contact_card',badge:'INFO'}
    );
  },

  // 47. PROFILE CODE SNIPPET
  code_snippet(c,D,t){
    const lines=[
      ['const',` dev = {`],
      ['  name:',` "${c.name||c.user}",`],
      ['  role:',` "${(c.tagline||'Creator').slice(0,30)}",`],
      ['  stack:',` [${getStackList(c).slice(0,3).map(s=>`"${s}"`).join(', ')}],`],
      ['  loc:',` "${c.location||'Earth'}"`]
    ];
    return card(240,t,'profile.config.js',
      lines.map(([k,v],i)=>tx(42,76+i*30,k,t.ac,14,'font-weight="700"')+tx(118,76+i*30,v,t.fg,14)).join('')
      + tx(42,226,'};',t.dim,14),
      {id:'code_snippet',badge:'CODE'}
    );
  },

  // 48. GLOW DIVIDER
  divider_glow(c,D,t){
    return card(84,t,'',
      `<line x1="60" y1="42" x2="840" y2="42" stroke="${t.line}" stroke-width="2"/>`
      + rect(240,40,420,4,'url(#ac-divider_glow)','rx="2" class="gr"')
      + `<polygon points="450,30 462,42 450,54 438,42" fill="${t.ac}" class="sh"/>`,
      {id:'divider_glow'}
    );
  }
};

// Pad an SVG cleanly to match a target height (strict equal heights for 2-column rows!)
function matchSvgHeight(svgStr,targetH,t){
  const m=svgStr.match(/viewBox="0 0 900 (\d+(?:\.\d+)?)"/);
  if(!m) return svgStr;
  const h=parseFloat(m[1]);
  if(!targetH||h>=targetH-0.5) return svgStr;
  const padY=((targetH-h)/2).toFixed(1);
  const bg=t?t.card:'#0f0f12', ln=t?t.line:'#27272e';
  const R=svgStr.includes('data-corner="square"')?0:18;
  const solid=(svgStr.match(/<rect class="edge-static"[^>]*\/>/)||[''])[0];
  const inner=svgStr.replace(solid,'').replace(/width="900" height="[^"]+" viewBox="0 0 900 [^"]+"/,'width="900" height="'+targetH+'" viewBox="0 0 900 '+targetH+'"');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${targetH}" viewBox="0 0 900 ${targetH}">${rect(1,1,898,targetH-2,bg,`rx="${R}" stroke="${ln}" stroke-width="1.2"`)}<svg x="0" y="${padY}" width="900" height="${h}" viewBox="0 0 900 ${h}">${inner.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>${solid.replace(/height="[^"]+"/,'height="'+(targetH-3)+'"')}</svg>`;
}

// Balanced random row layout generator (every row is strictly 1 or 2 columns summing to 100%)
function generateRowPlan(count,mode='mixed',seed){
  const plan=[];
  if(count<=0) return plan;
  if(mode==='1col'){for(let i=0;i<count;i++)plan.push(1);return plan;}
  if(mode==='2col'){
    let rem=count;
    while(rem>0){if(rem===1){plan.push(1);rem-=1;}else{plan.push(2);rem-=2;}}
    return plan;
  }
  if(mode==='mixed'){
    let rem=count, toggle=true;
    while(rem>0){
      if(toggle||rem===1){plan.push(1);rem-=1;}
      else{plan.push(2);rem-=2;}
      toggle=!toggle;
    }
    return plan;
  }
  // random balanced mode: strictly 1 or 2 per row so nothing ever overflows
  let s=seed!=null?seed:Date.now();
  const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  let rem=count;
  while(rem>0){
    if(rem===1){plan.push(1);rem-=1;}
    else{
      const pick=rnd()<0.52?2:1;
      plan.push(pick);rem-=pick;
    }
  }
  return plan;
}

// Group widgets into balanced rows according to rowPlan
function groupRows(list,plan){
  const rows=[];
  let idx=0, p=0;
  while(idx<list.length){
    const sz=(plan&&plan[p])?plan[p]:1;
    const take=Math.min(sz,list.length-idx);
    rows.push(list.slice(idx,idx+take));
    idx+=take;p++;
  }
  return rows;
}

function githubAssetsUrl(owner,repo,branch='main'){
  const path=s=>String(s).trim().split('/').map(encodeURIComponent).join('/');
  return `https://raw.githubusercontent.com/${encodeURIComponent(owner.trim())}/${encodeURIComponent(repo.trim())}/${path(branch.trim()||'main')}/assets`;
}

// The editor's host identifies the published project independently of the profile being designed.
function projectRepository(hostname='',pathname=''){
  const match=String(hostname).toLowerCase().match(/^([a-z0-9-]+)\.github\.io$/);
  if(!match) return {owner:'wiayouhi',repo:'pixel-profile'};
  const owner=match[1],segment=String(pathname).split('/').filter(Boolean)[0];
  let repo=segment&&segment!=='index.html'?segment:owner+'.github.io';
  try{repo=decodeURIComponent(repo);}catch{return {owner:'wiayouhi',repo:'pixel-profile'};}
  if(!/^[a-z\d_.-]+$/i.test(repo)) return {owner:'wiayouhi',repo:'pixel-profile'};
  return {owner,repo};
}

// Render the same files and row heights used by the build workflow.
function generateAssets(c,D){
  const active=(c.widgets||[]).filter(n=>!!wrapped[n]);
  const plan=Array.isArray(c.rowPlan)&&c.rowPlan.length
    ? c.rowPlan : generateRowPlan(active.length,c.layout||(c.columns===2?'2col':'1col'));
  const t=THEMES[c.theme]||THEMES.mono;
  const height=s=>{const m=s.match(/viewBox="0 0 900 (\d+(?:\.\d+)?)"/);return m?parseFloat(m[1]):220;};
  return groupRows(active,plan).flatMap(row=>{
    const files=row.map(name=>({name,svg:wrapped[name](c,D)}));
    const target=row.length===2?Math.max(...files.map(f=>height(f.svg))):0;
    return files.map(({name,svg})=>({name,svg:target?matchSvgHeight(svg,target,t):svg}));
  });
}

// Store SVG files in a ZIP archive without requiring an external library.
function createZip(files){
  const encoder=new TextEncoder(), chunks=[], directory=[];
  let offset=0, directorySize=0;
  const crc32=bytes=>{
    let crc=0xffffffff;
    for(const byte of bytes){
      crc^=byte;
      for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0);
    }
    return (crc^0xffffffff)>>>0;
  };
  for(const {name,content} of files){
    const filename=encoder.encode(name), data=encoder.encode(content);
    const crc=crc32(data), local=new Uint8Array(30+filename.length), l=new DataView(local.buffer);
    l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);
    l.setUint16(12,0x0021,true);l.setUint32(14,crc,true);
    l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,filename.length,true);
    local.set(filename,30);
    const central=new Uint8Array(46+filename.length), v=new DataView(central.buffer);
    v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);
    v.setUint16(8,0x0800,true);v.setUint16(14,0x0021,true);v.setUint32(16,crc,true);
    v.setUint32(20,data.length,true);v.setUint32(24,data.length,true);v.setUint16(28,filename.length,true);
    v.setUint32(42,offset,true);central.set(filename,46);
    chunks.push(local,data);directory.push(central);
    offset+=local.length+data.length;directorySize+=central.length;
  }
  const end=new Uint8Array(22), e=new DataView(end.buffer);
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);
  e.setUint32(12,directorySize,true);e.setUint32(16,offset,true);
  const zip=new Uint8Array(offset+directorySize+end.length);
  let pos=0;
  for(const chunk of [...chunks,...directory,end]){zip.set(chunk,pos);pos+=chunk.length;}
  return zip;
}

function createAssetsZip(files){
  return createZip(files.map(({name,svg})=>({name:`assets/${name}.svg`,content:svg})));
}

// Export the current settings and their actual SVGs together.
function generateProfileBundle(c,D,options={}){
  const widgets=(c.widgets||[]).filter(n=>!!wrapped[n]);
  const validPlan=Array.isArray(c.rowPlan)&&c.rowPlan.every(n=>n===1||n===2)
    &&c.rowPlan.reduce((a,b)=>a+b,0)===widgets.length;
  const rowPlan=validPlan?c.rowPlan:generateRowPlan(widgets.length,c.layout||'mixed');
  const snapshot={...c,widgets,rowPlan};
  const files=[
    {name:'README.md',content:generateMarkdown(snapshot,{baseUrl:'./assets'})+'\n'},
    {name:'docs/config.json',content:JSON.stringify(snapshot,null,2)+'\n'},
    ...generateAssets(snapshot,D).map(({name,svg})=>({name:`assets/${name}.svg`,content:svg}))
  ];
  if(options.automation){
    const {renderSource,buildSource,workflowSource}=options.automation;
    if(![renderSource,buildSource,workflowSource].every(s=>typeof s==='string'&&s.length))
      throw new Error('Profile workflow files unavailable');
    files.push(
      {name:'profile-studio/render.js',content:renderSource},
      {name:'profile-studio/profile-build.js',content:buildSource},
      {name:'.github/workflows/pixel-profile.yml',content:workflowSource}
    );
  }
  return createZip(files);
}

// Generate clean, copy-paste-ready GitHub README Markdown matching the exact balanced row layout
function generateMarkdown(c,opts={}){
  const base=(opts.baseUrl!=null?opts.baseUrl:'./assets').replace(/\/+$/,'');
  const active=(c.widgets||[]).filter(n=>!!widgets[n]);
  const plan=Array.isArray(c.rowPlan)&&c.rowPlan.length?c.rowPlan:generateRowPlan(active.length,c.layout||(c.columns===2?'2col':'1col'));
  const rows=groupRows(active,plan);
  const src=(name,row)=>opts.url?opts.url(name,row).replace(/&/g,'&amp;'):`${base}/${name}.svg`;
  // Profile text remains readable on GitHub even before the images load.
  const text=value=>String(value||'').replace(/\s+/g,' ').trim()
    .replace(/&/g,'&amp;').replace(/([\\`*_{}\[\]<>#|])/g,'\\$1');
  const name=text(c.name||c.user),tagline=text(c.tagline),location=text(c.location),stack=text(c.stack);
  const lines=[];
  if(name) lines.push(`# ${name}`,'');
  if(tagline) lines.push(tagline,'');
  if(location) lines.push(`📍 ${location}`,'');
  if(stack) lines.push('**Tech stack**','',stack,'');
  lines.push('<div align="center">','');
  rows.forEach(row=>{
    if(row.length===1){
      const n=row[0];
      lines.push(`<img src="${src(n,row)}" width="100%" alt="${n}" />`);
    }else{
      lines.push('<table width="100%" cellspacing="0" cellpadding="4"><tr>');
      row.forEach(n=>{
        lines.push(`  <td width="50%" align="center" valign="middle"><img src="${src(n,row)}" width="100%" alt="${n}" /></td>`);
      });
      lines.push('</tr></table>');
    }
    lines.push('');
  });
  if(c.counter) lines.push(`<img src="${e(c.counter)}" alt="visitors" />`,'');
  lines.push('</div>');
  return lines.join('\n');
}

// Data & Discord helpers
const toData=(user,repos,weeks)=>{
  const own=repos.filter(x=>!x.fork),langs={};
  own.forEach(x=>x.language&&(langs[x.language]=(langs[x.language]||0)+x.size+1));
  return {
    githubAvailable:true,
    contributionsAvailable:Array.isArray(weeks)&&weeks.length>0,
    repos:user.public_repos,
    followers:user.followers,
    stars:own.reduce((a,x)=>a+x.stargazers_count,0),
    weeks,
    langs:Object.entries(langs).sort((a,b)=>b[1]-a[1]),
    latest:own.filter(x=>x.name.toLowerCase()!==user.login.toLowerCase())
      .sort((a,b)=>b.pushed_at.localeCompare(a.pushed_at)).slice(0,4)
      .map(x=>({name:x.name,url:x.html_url,stars:x.stargazers_count,lang:x.language||'',days:Math.floor((Date.now()-new Date(x.pushed_at))/864e5)}))
  };
};

const asset=(a,v)=>!v?'':v.startsWith('mp:')?'https://media.discordapp.net/'+v.slice(3):v.startsWith('spotify:')?'https://i.scdn.co/image/'+v.slice(8):`https://cdn.discordapp.com/app-assets/${a.application_id}/${v}.png`;
const uri=async u=>{if(!u)return '';try{const r=await fetch(u);if(!r.ok)return '';let b='';for(const x of new Uint8Array(await r.arrayBuffer()))b+=String.fromCharCode(x);return `data:${r.headers.get('content-type')};base64,${btoa(b)}`;}catch{return '';}};

const discord=async id=>{
  if(!/^\d{15,21}$/.test(id||'')) return null;
  const j=await (await fetch('https://api.lanyard.rest/v1/users/'+id)).json();
  if(!j.success) return null;
  const d=j.data,u=d.discord_user,a=d.activities.find(x=>x.type!==4)||{},st=d.activities.find(x=>x.type===4),sp=d.spotify;
  const [avatar,large,small]=await Promise.all([
    u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128`:'https://cdn.discordapp.com/embed/avatars/0.png',
    sp?sp.album_art_url:asset(a,a.assets?.large_image),
    sp?'':asset(a,a.assets?.small_image)
  ].map(uri));
  return {name:u.global_name||u.username,status:d.discord_status,avatar,large,small,title:sp?sp.song:a.name||st?.state,details:sp?sp.artist:a.details,state:sp?sp.album:a.state};
};

// Settings <-> link query. The editor and the live API share these so a link always matches the preview.
const LINK_DEFAULTS={user:'',name:'',tagline:'',location:'',texts:'',stack:'',discord:'',theme:'mono',accent:'',photo:'',entrance:'auto',edge:'none',corner:'round',anim:'1',animStyle:'random',speed:'normal',portraitStyle:'clear_morph',charSet:'symbols'};
const LINK_CHOICES={entrance:['auto','squares','lines','blinds','none'],edge:['none','static','line','sweep','neon','auto'],corner:['round','square'],anim:['0','1'],animStyle:['random','gloss','breathe','float','glitch'],speed:['normal','fast','slow'],portraitStyle:['led','clear_morph','photo_frame','random','morph','squares','chars','halftone'],charSet:['symbols','blocks','braille','cyber']};
function widgetUrl(base,name,c,height){
  const q=new URLSearchParams();
  for(const k in LINK_DEFAULTS){
    let v=k==='anim'?(c.anim===false?'0':'1'):k==='texts'?[].concat(c.texts||[]).join(','):String(c[k]||'');
    if(k==='edge'&&!c.edge) v=c.gloss===false?'none':'auto';
    if(v&&v!==LINK_DEFAULTS[k]) q.set(k,v);
  }
  if(c.px&&String(c.portrait).length===2288) q.set('px',packPortrait(c.portrait));
  if(height) q.set('h',Math.round(height));
  const query=q.toString();
  return base.replace(/\/+$/,'')+'/w/'+name+'.svg'+(query?'?'+query:'');
}
// รูปจุด 44x52 (ค่า 0-9) บีบให้สั้นพอจะใส่ในลิงก์
const packPortrait=m=>{let b='';for(let i=0;i<2288;i+=2) b+=String.fromCharCode((+m[i]<<4)|+m[i+1]);return btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const unpackPortrait=s=>{
  if(!/^[\w-]{1526}$/.test(s||'')) return '';
  const m=Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),ch=>{const n=ch.charCodeAt(0);return `${n>>4}${n&15}`;}).join('');
  return /^\d{2288}$/.test(m)?m:'';
};
function configFromQuery(q){
  const c={};
  for(const k in LINK_DEFAULTS){
    let v=(q.get(k)||LINK_DEFAULTS[k]).slice(0,300);
    if(LINK_CHOICES[k]&&!LINK_CHOICES[k].includes(v)) v=LINK_DEFAULTS[k];
    c[k]=v;
  }
  if(!Object.hasOwn(THEMES,c.theme)) c.theme='mono';
  if(!/^#[0-9a-f]{6}$/i.test(c.accent)) c.accent='';
  if(!/^[a-z0-9-]{1,39}$/i.test(c.user)) c.user='';
  if(!/^\d{15,22}$/.test(c.discord)) c.discord='';
  if(!/^[a-z0-9]{1,16}$/.test(c.photo)) c.photo='';
  c.portrait=unpackPortrait(q.get('px'));
  c.anim=c.anim!=='0';
  c.texts=c.texts.split(',').map(x=>x.trim()).filter(Boolean);
  return c;
}

// รูปจากลิงก์: อ่าน portrait.jpg จาก repo USERNAME/USERNAME (photo ในลิงก์ใช้กันแคชรูปเก่า)
const loadPhoto=async c=>{
  if(!c.photo||!c.user) return true;
  const data=await uri(`https://raw.githubusercontent.com/${c.user}/${c.user}/HEAD/portrait.jpg?v=${c.photo}`);
  if(!data.startsWith('data:image/')){
    if(!c.portrait) return false;
    c.portraitStyle='led';return true;
  }
  c.portraitImg=data;c.portraitStyle='photo_frame';
  return true;
};

const wrapped={};
// Square corners: flatten cards, panels and chips. Thin bars, dots and the avatar keep their shape.
const squareCorners=svg=>svg.replace(/<rect\b[^>]*>/g,tag=>{
  const n=k=>+((tag.match(new RegExp(' '+k+'="([\\d.]+)"'))||[])[1]||0);
  return n('width')>=40&&n('height')>=18&&n('rx')<=18?tag.replace(/ rx="[\d.]+"/,' rx="0"'):tag;
}).replace('<svg ','<svg data-corner="square" ');
const githubWidgets=new Set(['show','numbers','log','board','changelog','repos_cards','langs_grid','languages','donut','metrics_bar','now_building','mini_stats','pinned_duo','trophy_row']);
const contributionWidgets=new Set(['streak','activity','heatmap_3d','commit_pulse','calendar_mini']);
for(const n in widgets){
  wrapped[n]=(c,D)=>{
    const base=THEMES[c.theme]||THEMES.mono;
    const isCustom=!!(c.accent&&c.accent.toLowerCase()!==base.ac.toLowerCase());
    const t={...base,...(isCustom?{ac:c.accent,ac2:c.accent,mono:0}:{}),off:c.anim===false,gloss:c.gloss!==false,edge:c.edge,corner:c.corner,sp:speedMul(c),animStyle:c.animStyle||'gloss',entrance:c.entrance};
    const finish=svg=>t.corner==='square'?squareCorners(svg):svg;
    if((D.githubAvailable===false&&githubWidgets.has(n))||
       (D.contributionsAvailable===false&&contributionWidgets.has(n))){
      const message=contributionWidgets.has(n)?'Run the profile workflow for contribution data':'GitHub data unavailable';
      return finish(card(180,t,META[n]?.label||n,tx(42,110,message,t.dim,18),{id:n,badge:'DATA'}));
    }
    return finish(widgets[n](c,D,t));
  };
}

root.Pixel={packPortrait,loadPhoto,widgetUrl,configFromQuery,widgets:wrapped,meta:META,toData,discord,THEMES,LANG_COLORS,CHAR_SETS,langLogo,generateRowPlan,groupRows,generateMarkdown,matchSvgHeight,githubAssetsUrl,projectRepository,generateAssets,createAssetsZip,generateProfileBundle};
if(typeof module!=='undefined') module.exports=root.Pixel;
})(typeof window!=='undefined'?window:globalThis);
