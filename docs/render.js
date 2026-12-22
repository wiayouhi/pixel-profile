(function(root){
const F={
  0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71111',8:'75757',9:'75717',
  A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',
  K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',
  U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','-':'00700','.':'00002','_':'00007','+':'02720'
};

const THEMES={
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
  footer:     {cat:'visual',  label:'Wave Footer',desc:'Layered animated sine-wave sign-off footer',h:150,wide:true}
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
function card(h,t,title,body,opts={}){
  const off=t.off;
  const id=safeId(opts.id||title||'c');
  const sp=t.sp||1;
  const d=(s)=>(s*sp).toFixed(2)+'s';
  const gloss=t.gloss!==false&&!off;
  const badge=opts.badge?tx(870,36,opts.badge,t.ac,12,'text-anchor="end" font-weight="700" letter-spacing="1.2"'):'';
  const glossOp=t.light?0.35:0.13;
  const glossLayer=gloss?`
    <g clip-path="url(#cp-${id})" pointer-events="none">
      <rect class="gloss-beam" x="-260" y="-40" width="180" height="${h+80}" fill="url(#gl-${id})" transform="skewX(-22)"/>
      <rect class="edge-beam" x="0" y="1" width="220" height="2" fill="url(#ed-${id})" opacity="0.9"/>
    </g>`:'';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">
<defs>
  <clipPath id="cp-${id}">${rect(1,1,898,h-2,'#000','rx="18"')}</clipPath>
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
  @keyframes z{0%{opacity:0;transform:scale(.72) translateY(6px)}10%{opacity:1;transform:scale(1.03) translateY(0)}14%,88%{opacity:1;transform:none}96%,100%{opacity:0;transform:scale(.94)}}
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
  @keyframes sc{0%{opacity:0;transform:translateY(8px)}4%,29%{opacity:1;transform:none}34%,100%{opacity:0;transform:translateY(-8px)}}
  .it{transform-box:fill-box;transform-origin:center;animation:it ${d(12)} cubic-bezier(.22,1,.36,1) infinite both}
  @keyframes it{0%{opacity:0;transform:scale(.75)}5%{opacity:1;transform:scale(1.04)}8%,100%{opacity:1;transform:none}}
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
  ${off?'*{animation:none!important}.m-ch{opacity:0!important}':''}
  @media(prefers-reduced-motion:reduce){*{animation:none!important}.m-ch{opacity:0!important}}
</style>
${rect(1,1,898,h-2,`url(#bg-${id})`,`rx="18" stroke="${t.line}" stroke-width="1.2"`)}
<g clip-path="url(#cp-${id})">
  ${rect(0,0,900,h,`url(#aw-${id})`)}
  ${rect(0,0,900,h,`url(#aw2-${id})`)}
  ${title?`<circle cx="32" cy="31" r="4" fill="${t.ac}" class="sh"/>${tx(46,36,title,t.dim,14,'font-weight="600" letter-spacing="0.4"')}`:''}
  ${badge}
  ${body}
</g>
${glossLayer}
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

// Upgraded artistic Portrait renderer: morphs between Rounded Squares & Special Unicode Characters!
function renderPortrait(p,t,ox,oy,W=28,H=32,S=7,mode='morph',charSet='symbols',id='pt'){
  const glyphs=CHAR_SETS[charSet]||CHAR_SETS.symbols;
  const fw=W*S+18, fh=H*S+18, fx=ox-9, fy=oy-9;
  let sqLayer='', chLayer='', htLayer='';
  for(let y=0;y<H;y++){
    const d=(y*0.045).toFixed(2);
    let sqRow='', chRow='', htRow='';
    for(let x=0;x<W;x++){
      let v=samplePortrait(p,W,H,x,y);
      if(t.light&&p) v=9-v;
      if(!v) continue;
      // If custom photo is 44x52 map it cleanly
      if(p&&p.length===44*52){
        const sx=Math.min(43,Math.floor(x/W*44)), sy=Math.min(51,Math.floor(y/H*52));
        v=+p[sy*44+sx]||0;
        if(t.light) v=9-v;
        if(!v) continue;
      }
      const px=ox+x*S, py=oy+y*S, frac=v/9;
      const col=v>=7?(t.ac2||t.ac):t.ac;
      const op=(0.32+frac*0.68).toFixed(2);
      if(mode==='morph'||mode==='squares'){
        const sz=Math.max(2,S*(0.36+frac*0.56)), off=(S-sz)/2;
        sqRow+=`<rect x="${(px+off).toFixed(1)}" y="${(py+off).toFixed(1)}" width="${sz.toFixed(1)}" height="${sz.toFixed(1)}" rx="${(sz*0.28).toFixed(1)}" fill="${col}" opacity="${op}"/>`;
      }
      if(mode==='morph'||mode==='chars'){
        const gi=Math.min(glyphs.length-1,Math.max(1,Math.round(frac*(glyphs.length-1))));
        const gch=glyphs[gi];
        chRow+=`<text x="${(px+S/2).toFixed(1)}" y="${(py+S*0.82).toFixed(1)}" fill="${col}" font-size="${(S*1.12).toFixed(1)}" text-anchor="middle" opacity="${op}" font-weight="${v>=7?'700':'400'}">${e(gch)}</text>`;
      }
      if(mode==='halftone'){
        htRow+=`<circle cx="${(px+S/2).toFixed(1)}" cy="${(py+S/2).toFixed(1)}" r="${(0.8+frac*S*0.42).toFixed(1)}" fill="${col}" opacity="${op}"/>`;
      }
    }
    if(sqRow) sqLayer+=`<g ${mode==='morph'?`class="m-sq" style="animation-delay:${d}s"`:`class="f" style="animation-delay:${d}s"`}>${sqRow}</g>`;
    if(chRow) chLayer+=`<g ${mode==='morph'?`class="m-ch" style="animation-delay:${d}s"`:`class="f" style="animation-delay:${d}s"`}>${chRow}</g>`;
    if(htRow) htLayer+=`<g class="f" style="animation-delay:${d}s">${htRow}</g>`;
  }

  const corners=`
    <path d="M${fx-4} ${fy+14}V${fy-4}H${fx+14}" fill="none" stroke="${t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx+fw-14} ${fy-4}H${fx+fw+4}V${fy+14}" fill="none" stroke="${t.ac2||t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx-4} ${fy+fh-14}V${fy+fh+4}H${fx+14}" fill="none" stroke="${t.ac2||t.ac}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M${fx+fw-14} ${fy+fh+4}H${fx+fw+4}V${fy+fh-14}" fill="none" stroke="${t.ac}" stroke-width="2.2" stroke-linecap="round"/>`;

  return `<g>
    <clipPath id="pcp-${id}">${rect(fx,fy,fw,fh,'#000','rx="14"')}</clipPath>
    ${rect(fx,fy,fw,fh,t.bg,`rx="14" stroke="${t.line}" stroke-width="1.2"`)}
    <g clip-path="url(#pcp-${id})">
      ${rect(fx,fy,fw,fh,`url(#aw-${id})`,'opacity="0.7"')}
      ${sqLayer}${chLayer}${htLayer}
      <rect class="scan" x="${fx}" y="${fy-20}" width="${fw}" height="14" fill="url(#ed-${id})" opacity="0.28"/>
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
  return String(c.stack||'Python, JavaScript, TypeScript, React, Node.js, Docker, Git').split(',').map(v=>v.trim()).filter(Boolean).slice(0,24);
}
function getTopLangs(D,n=6){
  const list=D.langs&&D.langs.length?D.langs:[['Python',45],['JavaScript',28],['TypeScript',16],['HTML',7],['CSS',4]];
  return list.slice(0,n);
}
function getLatest(D,n=4){
  return (D.latest&&D.latest.length?D.latest:[
    {name:'profile-studio-v2',days:1,stars:42,lang:'JavaScript'},
    {name:'neural-sketch',days:4,stars:29,lang:'Python'},
    {name:'motion-kit',days:11,stars:18,lang:'TypeScript'},
    {name:'cli-forge',days:26,stars:12,lang:'Go'}
  ]).slice(0,n);
}

// =========================================================================
// 28 CREATIVE WIDGETS
// =========================================================================
const widgets={
  // 1. HERO
  hero(c,D,t){
    const name=(c.name||c.user||'CREATOR').slice(0,11);
    const k=Math.min(10,Math.floor(540/(name.length*8)));
    const pMode=c.portraitStyle||'morph', cSet=c.charSet||'symbols';
    const port=renderPortrait(c.portrait,t,38,44,28,32,7,pMode,cSet,'hero');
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
    const pMode=c.portraitStyle||'morph', cSet=c.charSet||'symbols';
    const port=renderPortrait(c.portrait,t,44,58,34,36,6.8,pMode,cSet,'pstudio');
    const rx=330;
    const modeLabel={morph:'SQUARES ⇄ GLYPHS',squares:'PIXEL MOSAIC',chars:'SPECIAL GLYPHS',halftone:'HALFTONE DOTS'}[pMode]||'MORPH';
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

  // 5. DISCORD LIVE
  discord(c,D,t){
    const d=D.discord;
    if(!d) return card(186,t,'discord presence',
      `<circle cx="96" cy="110" r="38" fill="${t.bg}" stroke="${t.line}" stroke-width="2"/>`
      + `<circle cx="96" cy="110" r="44" fill="none" stroke="${t.ac}" stroke-width="1.4" stroke-dasharray="6 6" class="spin"/>`
      + tx(96,116,'D',t.ac,28,'text-anchor="middle" font-weight="800"')
      + tx(168,94,'Connect your Discord ID',t.fg,22,'font-weight="700"')
      + tx(168,122,'Join discord.gg/lanyard & paste your user ID',t.dim,14)
      + rect(168,136,120,24,t.bg,`rx="12" stroke="${t.line}"`)+`<circle cx="184" cy="148" r="4" fill="#80848e" class="sh"/>`+tx(198,152,'OFFLINE',t.dim,11,'font-weight="700"'),
      {id:'discord',badge:'LANYARD'}
    );
    const img=(u,x,y,z,r)=>u?`<clipPath id="dc-${x}"><rect x="${x}" y="${y}" width="${z}" height="${z}" rx="${r}"/></clipPath><image href="${e(u)}" x="${x}" y="${y}" width="${z}" height="${z}" clip-path="url(#dc-${x})"/>`:'';
    const col={online:'#3ba55d',idle:'#faa81a',dnd:'#ed4245'}[d.status]||'#80848e', cut=v=>String(v||'').slice(0,42);
    return card(186,t,'discord presence',
      `<circle cx="76" cy="108" r="52" fill="none" stroke="${col}" stroke-width="2" class="pulse-ring"/>`
      + (d.avatar?img(d.avatar,28,60,96,48):`<circle cx="76" cy="108" r="48" fill="${t.bg}"/>`)
      + rect(100,132,22,22,col,'rx="11" class="sh" stroke="#000" stroke-width="2"')
      + img(d.large,160,54,108,14)
      + tx(296,82,cut(d.name),t.fg,26,'font-weight="800"')
      + tx(296,112,cut(d.title||d.status),t.ac,17,'font-weight="700"')
      + tx(296,138,cut(d.details),t.dim,14)
      + tx(296,160,cut(d.state),t.dim,13),
      {id:'discord',badge:String(d.status||'LIVE').toUpperCase()}
    );
  },

  // 6. SPOTIFY / NOW PLAYING
  spotify(c,D,t){
    const sp=D.discord&&D.discord.title&&D.discord.details?D.discord:null;
    const song=sp?sp.title:'Midnight Lo-Fi Coding';
    const artist=sp?sp.details:'Profile Studio Radio';
    const eq=[0.5,0.9,0.4,1,0.65,0.85,0.35,0.75,0.55].map((h,i)=>rect(748+i*12,118-h*42,7,h*42,i%2?t.ac:t.ac2||t.ac,`rx="3.5" class="eq" ${dl(i*0.14)}`)).join('');
    return card(186,t,'now playing',
      `<g class="spin"><circle cx="96" cy="112" r="46" fill="#111" stroke="${t.line}" stroke-width="2"/><circle cx="96" cy="112" r="34" fill="none" stroke="${t.line}" opacity="0.6"/><circle cx="96" cy="112" r="22" fill="${t.ac}" opacity="0.85"/><circle cx="96" cy="112" r="7" fill="${t.card}"/></g>`
      + tx(174,88,String(song).slice(0,32),t.fg,26,'font-weight="800"')
      + tx(174,116,String(artist).slice(0,40),t.dim,15)
      + rect(174,136,520,7,t.line,'rx="3.5"')
      + rect(174,136,340,7,'url(#ac-spotify)','rx="3.5" class="gr"')
      + tx(174,160,'02:14',t.dim,12)
      + tx(694,160,'03:45',t.dim,12,'text-anchor="end"')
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
    const total=(D.weeks||[]).flat().reduce((a,b)=>a+b,0)||342;
    const flat=(D.weeks||[]).flat();
    let cur=0,best=0,run=0;for(const n of flat){if(n>0){run++;if(run>best)best=run;}else run=0;}cur=run||12;best=best||28;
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
        const isoX=450+(x-y)*20, isoY=135+(x+y)*7-20;
        const topC=n?t.ac:t.line, sideC=n?(t.ac2||t.ac):t.card2;
        bars+=`<g class="f" ${dl((x+y)*0.03)}>`
          + `<polygon points="${isoX},${isoY-bh} ${isoX+16},${isoY+6-bh} ${isoX},${isoY+12-bh} ${isoX-16},${isoY+6-bh}" fill="${topC}" opacity="${n?0.95:0.4}"/>`
          + `<polygon points="${isoX-16},${isoY+6-bh} ${isoX},${isoY+12-bh} ${isoX},${isoY+12} ${isoX-16},${isoY+6}" fill="${sideC}" opacity="${n?0.55:0.25}"/>`
          + `<polygon points="${isoX},${isoY+12-bh} ${isoX+16},${isoY+6-bh} ${isoX+16},${isoY+6} ${isoX},${isoY+12}" fill="${topC}" opacity="${n?0.4:0.2}"/>`
          + `</g>`;
      }
    }
    return card(220,t,'3d isometric contributions',bars,{id:'heatmap_3d',badge:'ISO 3D'});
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
  }
};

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

// Generate clean, copy-paste-ready GitHub README Markdown matching the exact balanced row layout
function generateMarkdown(c,opts={}){
  const base=(opts.baseUrl!=null?opts.baseUrl:'./assets').replace(/\/+$/,'');
  const active=(c.widgets||[]).filter(n=>!!widgets[n]);
  const plan=Array.isArray(c.rowPlan)&&c.rowPlan.length?c.rowPlan:generateRowPlan(active.length,c.layout||(c.columns===2?'2col':'1col'));
  const rows=groupRows(active,plan);
  const lines=['<div align="center">',''];
  rows.forEach(row=>{
    if(row.length===1){
      const n=row[0];
      lines.push(`<img src="${base}/${n}.svg" width="100%" alt="${n}" />`);
    }else{
      lines.push('<table width="100%" cellspacing="0" cellpadding="4"><tr>');
      row.forEach(n=>{
        lines.push(`  <td width="50%" align="center" valign="middle"><img src="${base}/${n}.svg" width="100%" alt="${n}" /></td>`);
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

const wrapped={};
for(const n in widgets){
  wrapped[n]=(c,D)=>{
    const base=THEMES[c.theme]||THEMES.mono;
    const isCustom=!!(c.accent&&c.accent.toLowerCase()!==base.ac.toLowerCase());
    const t={...base,...(isCustom?{ac:c.accent,mono:0}:{}),off:c.anim===false,gloss:c.gloss!==false,sp:speedMul(c)};
    return widgets[n](c,D,t);
  };
}

root.Pixel={widgets:wrapped,meta:META,toData,discord,THEMES,LANG_COLORS,CHAR_SETS,langLogo,generateRowPlan,groupRows,generateMarkdown};
if(typeof module!=='undefined') module.exports=root.Pixel;
})(typeof window!=='undefined'?window:globalThis);
