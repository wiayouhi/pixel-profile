(function (root) {
const F = {0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71111',8:'75757',9:'75717',
A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','-':'00700','.':'00002','_':'00007'};
const r = (x,y,w,h,c,a='') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>`;
function px(s, x, y, k, c) {
  return [...String(s).toUpperCase()].map((ch,i) => [...(F[ch]||'00000')].map((row,j) =>
    [4,2,1].map((b,n) => (+row & b) ? r(x+(i*4+n)*k, y+j*k, k, k, c) : '').join('')).join('')).join('');
}
const icon = (rows,x,y,k,c) => rows.split(' ').map((s,j)=>[...s].map((v,i)=>v==='#'?r(x+i*k,y+j*k,k,k,c):'').join('')).join('');
const ICONS = {
  repos:'###### #....# #.##.# #....# ###### #.##..', stars:'..##.. ..##.. ###### .####. .####. ##..##',
  followers:'..##.. .####. ..##.. .####. ###### ######'};
function wrap(w,h,c,body,delay=0) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">
<style>.in{animation:in .9s steps(8) ${delay}s both}@keyframes in{from{opacity:0;transform:translateY(24px)}}
.bob{animation:bob 1.6s steps(2) infinite}@keyframes bob{50%{transform:translateY(-6px)}}
.tw{animation:tw 2s steps(3) infinite}@keyframes tw{50%{opacity:.15}}
.blink{opacity:0;animation:bl 4s steps(1) infinite}@keyframes bl{94%{opacity:1}98%{opacity:0}}
.pop{animation:pop .5s steps(4) backwards}@keyframes pop{from{opacity:0;transform:translateY(-16px)}}
.grow{transform-box:fill-box;transform-origin:left;animation:gr 1.5s steps(16) backwards}@keyframes gr{from{transform:scaleX(0)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<g class="in">${r(4,4,w-8,h-8,c.bg)}${r(8,0,w-16,4,c.accent)}${r(8,h-4,w-16,4,c.accent)}${r(0,8,4,h-16,c.accent)}${r(w-4,8,4,h-16,c.accent)}${[[4,4],[w-8,4],[4,h-8],[w-8,h-8]].map(p=>r(p[0],p[1],4,4,c.accent)).join('')}${body}</g></svg>`;
}
// ตัวละครต้นฉบับ วาดบนกริด 32x32
function girl(c) {
  const h=c.hair, s='#ffd9c4', d='#2a2140';
  const R=(x,y,w,ht,f,a)=>r(x,y,w,ht,f,a);
  return R(8,6,16,20,h)+R(6,10,3,18,h)+R(23,10,3,18,h)+R(10,4,12,3,h)
  +R(8,2,3,4,c.accent)+R(21,2,3,4,c.accent)+R(9,3,14,2,d)
  +R(10,9,12,12,s)+R(11,21,10,1,s)+R(14,22,4,2,s)
  +R(10,7,12,4,h)+R(10,11,3,2,h)+R(15,11,2,1,h)+R(20,11,2,3,h)
  +R(6,11,3,6,d)+R(23,11,3,6,d)+R(7,12,1,4,c.accent)+R(24,12,1,4,c.accent)
  +R(12,14,2,3,d)+R(18,14,2,3,d)+R(12,14,1,1,'#fff')+R(18,14,1,1,'#fff')
  +`<g class="blink">${R(12,14,2,3,s)+R(18,14,2,3,s)+R(12,16,2,1,d)+R(18,16,2,1,d)}</g>`
  +R(11,18,2,1,'#ff8fab')+R(19,18,2,1,'#ff8fab')+R(15,19,2,1,'#b0506a')
  +R(9,23,14,9,c.accent)+R(7,25,2,7,c.accent)+R(23,25,2,7,c.accent)+R(15,23,2,5,'#fff');
}
const W = {
  hero(c,D) {
    let sky='';
    for(let i=0;i<60;i++) sky+=r((i*137)%880+8,(i*71)%170+10,4,4,i%5?'#fff':c.accent,`class="tw" style="animation-delay:${(i%9)*.23}s"`);
    let city='';
    for(let i=0;i<22;i++){const ht=30+(i*47)%70; city+=r(8+i*40,252-ht,36,ht,'#2d2760');
      for(let y=260-ht;y<240;y+=14) city+=r(16+i*40,y,6,6,'#ffd479',`class="tw" style="animation-delay:${((i+y)%7)*.4}s"`);}
    const hearts=[0,1,2].map(i=>`<g class="bob" style="animation-delay:${i*.4}s">${icon('.#.#. ##### ##### .###. ..#..',600+i*50,60+i*22,5,c.accent)}</g>`).join('');
    return wrap(900,260,c,`${sky}${city}${hearts}<g class="bob"><g transform="translate(354,62) scale(6)">${girl(c)}</g></g>`);
  },
  stats(c,D) {
    return wrap(900,120,c,['repos','stars','followers'].map((k,i)=>{const x=60+i*290;
      return `<g class="pop" style="animation-delay:${.3+i*.25}s"><g class="bob" style="animation-delay:${i*.3}s">${icon(ICONS[k],x,36,8,c.accent)}</g>${px(D[k],x+76,38,9,'#fff')}</g>`}).join(''),.2);
  },
  activity(c,D) {
    const max=Math.max(1,...D.weeks.flat());
    return wrap(900,150,c,D.weeks.slice(-53).map((w,x)=>w.map((n,y)=>`<g class="pop" style="animation-delay:${x*.03}s">${
      r(27+x*16,21+y*16,12,12,n?c.accent:'#2d2760',n?`fill-opacity="${(.35+.65*n/max).toFixed(2)}"`:'')}</g>`).join('')).join('')
      +`<g>${r(27,135,12,6,'#fff')}<animateTransform attributeName="transform" type="translate" values="0 0;832 0;0 0" dur="12s" repeatCount="indefinite"/></g>`,.4);
  },
  skills(c,D) {
    const top=D.langs.slice(0,5), max=top[0]?top[0][1]:1;
    return wrap(900,30+top.length*40,c,top.map(([n,v],i)=>px(n.slice(0,12),30,28+i*40,4,'#fff')
      +r(240,28+i*40,630,20,'#2d2760')+r(240,28+i*40,Math.max(10,630*v/max),20,['#ff6fb5','#7ee0c3','#ffd479','#809ecf','#b795ff'][i],`class="grow" style="animation-delay:${.6+i*.2}s"`)).join(''),.6);
  },
  latest(c,D) {
    return wrap(900,30+D.latest.length*46,c,D.latest.map((p,i)=>{const y=26+i*46;
      return `<g class="pop" style="animation-delay:${.8+i*.2}s">${r(30,y+6,12,12,c.accent,'class="tw"')}${px(p.name.slice(0,26),62,y,5,'#fff')}
      ${icon('.###. #.#.# #.### #...# .###.',730,y,5,'#809ecf')}${px(p.days+'D',775,y,5,'#809ecf')}</g>`}).join(''),.8);
  }
};
const toData = (user,repos,weeks) => {
  const own=repos.filter(x=>!x.fork), langs={};
  own.forEach(x=>x.language&&(langs[x.language]=(langs[x.language]||0)+x.size+1));
  return {repos:user.public_repos, followers:user.followers, stars:own.reduce((a,x)=>a+x.stargazers_count,0), weeks,
    langs:Object.entries(langs).sort((a,b)=>b[1]-a[1]),
    latest:own.filter(x=>x.name.toLowerCase()!==user.login.toLowerCase()).sort((a,b)=>b.pushed_at.localeCompare(a.pushed_at)).slice(0,3)
      .map(x=>({name:x.name,url:x.html_url,days:Math.floor((Date.now()-new Date(x.pushed_at))/864e5)}))};
};
root.Pixel={widgets:W,toData};
if(typeof module!=='undefined') module.exports=root.Pixel;
})(typeof window!=='undefined'?window:globalThis);
