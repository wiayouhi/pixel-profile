(function(root){
const F={0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71111',8:'75757',9:'75717',A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'65555',O:'25552',P:'65644',Q:'25563',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247','-':'00700','.':'00002','_':'00007'};
const THEMES={ember:{bg:'#0e0a09',card:'#171110',line:'#2e201c',fg:'#f6ece8',dim:'#8d7770',ac:'#ff5a36'},
mono:{bg:'#0a0a0a',card:'#141414',line:'#272727',fg:'#f2f2f2',dim:'#808080',ac:'#ffffff'},
ocean:{bg:'#070d14',card:'#0d1621',line:'#1b2b3d',fg:'#e8f1fa',dim:'#6f869e',ac:'#4cc2ff'},
matrix:{bg:'#050b07',card:'#0a140d',line:'#17301e',fg:'#e4f7e9',dim:'#628a6c',ac:'#3ee37a'},
violet:{bg:'#0c0a12',card:'#15121f',line:'#29233b',fg:'#efecfa',dim:'#837b9e',ac:'#a78bfa'},
paper:{light:1,bg:'#f4f3ef',card:'#ffffff',line:'#dedcd5',fg:'#171717',dim:'#77756e',ac:'#171717'}};
const e=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
const rect=(x,y,w,h,f,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${a}/>`;
const tx=(x,y,s,f,size=14,a='')=>`<text x="${x}" y="${y}" fill="${f}" font-size="${size}" ${a}>${e(s)}</text>`;
const dl=s=>`style="animation-delay:${s.toFixed(2)}s"`;
function card(h,t,title,body){
 const off=t.off;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">
<style>.in,.f{transform-box:fill-box;transform-origin:center;animation:z 8s ease-out infinite both}@keyframes z{0%{opacity:0;transform:scale(.6)}8%{opacity:1;transform:scale(1.06)}11%,90%{opacity:1;transform:none}97%,100%{opacity:0;transform:scale(.9)}}
.sh{transform-box:fill-box;transform-origin:center;animation:sh 2.4s ease-in-out infinite}@keyframes sh{50%{opacity:.35;transform:scale(.7)}}.cur{animation:cur 1s steps(1) infinite}@keyframes cur{50%{opacity:0}}
.fl{transform-box:fill-box;transform-origin:center;animation:fl 8s infinite both}@keyframes fl{0%{transform:scaleY(0)}6%{transform:scaleY(1.15)}9%,92%{transform:none}97%,100%{transform:scaleY(0)}}
.gr{transform-box:fill-box;transform-origin:left;animation:gr 8s ease-out infinite both}@keyframes gr{0%{transform:scaleX(0)}18%,90%{transform:none}100%{transform:scaleX(0)}}
.roll{animation:roll 4s ease-in-out infinite alternate}@keyframes roll{0%{transform:translateY(0)}}
.sc{animation:sc 12s infinite both}@keyframes sc{0%{opacity:0}3%,30%{opacity:1}33%,100%{opacity:0}}
.it{transform-box:fill-box;transform-origin:center;animation:it 12s ease-out infinite both}@keyframes it{0%{opacity:0;transform:scale(0)}4%{opacity:1;transform:scale(1.1)}6%,100%{opacity:1;transform:none}}
${off?'*{animation:none!important}':''}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${rect(1,1,898,h-2,t.card,`rx="16" stroke="${t.line}"`)}<g>${title?tx(28,36,title,t.dim,15):''}${body}</g></svg>`;
}
function led(s,x,y,k,t){
 return [...String(s).toUpperCase()].map((ch,i)=>[...(F[ch]||'00000')].map((row,j)=>[4,2,1].map((b,n)=>[0,1,2,3].map(q=>{
  const on=+row&b, cx=x+(i*4+n)*k*2+(q%2)*k, cy=y+j*k*2+(q>>1)*k;
  return `<circle cx="${cx}" cy="${cy}" r="${k*.38}" fill="${on?t.ac:t.line}" ${on?`class="f" ${dl(.3+(i*4+n)*.05)}`:''}/>`;}).join('')).join('')).join('')).join('');
}
function portrait(p,t){
 const W=44,H=52,S=5; let out='';
 for(let y=0;y<H;y++){let row='';for(let x=0;x<W;x++){
  let v;
  if(p) v=+p[y*W+x]||0;
  else {const head=((x-22)/11)**2+((y-19)/14)**2<1, body=((x-22)/20)**2+((y-52)/17)**2<1; v=head||body?Math.max(2,9-Math.floor((x+y)/11)):0;}
  if(t.light&&p) v=9-v;
  if(v) row+=`<circle cx="${34+x*S}" cy="${30+y*S}" r="${(.5+v/9*1.9).toFixed(1)}"/>`;
 } out+=`<g class="f" ${dl(y*.025)}>${row}</g>`;}
 return `<g fill="${t.ac}">${out}</g>`;
}
function number(v,x,y,t,id){
 const d=[...String(v)], H=52, W=30;
 return `<clipPath id="${id}">${rect(x,y,d.length*W,H,'#000')}</clipPath><g clip-path="url(#${id})">${d.map((n,i)=>{
  const end=10+ +n; let col='';for(let j=0;j<=end;j++)col+=tx(x+i*W+W/2,y+40+j*H,j%10,t.fg,44,'text-anchor="middle" font-weight="700"');
  return `<g class="roll" style="transform:translateY(-${end*H}px);animation-delay:${(i*.15).toFixed(2)}s">${col}</g>`;}).join('')}</g>`;
}
const widgets={
 hero(c,D,t){
  const name=(c.name||c.user).slice(0,12), k=Math.min(10,Math.floor(580/(name.length*8))), x=c.portrait?285:40, say=(c.texts&&c.texts.length?c.texts:[c.tagline]).slice(0,3);
  return card(320,t,'',(c.portrait?portrait(c.portrait,t):'')+led(name,x,80,k,t)
   +say.map((v,i)=>tx(x,218,v,t.fg,19,say.length>1?`class="sc" ${dl(i*4)} opacity="${i?0:1}"`:'')).join('')+tx(x,250,c.location,t.dim,15)+rect(x,268,10,18,t.ac,'class="cur"'));
 },
 show(c,D,t){
  const it=(i,j,b)=>`<g class="it" ${dl(i*4+j*.15)}>${b}</g>`, sum=D.langs.reduce((a,l)=>a+l[1],0)||1, top=D.langs.slice(0,5), max=top[0]?top[0][1]:1;
  const scenes=[
   it(0,0,tx(40,90,'$ whoami',t.ac,20))+it(0,3,tx(40,140,c.name||c.user,t.fg,40,'font-weight="700"'))+it(0,6,tx(40,180,c.tagline,t.dim,18)),
   it(1,0,tx(40,60,'repository',t.dim)+tx(860,60,'updated',t.dim,14,'text-anchor="end"'))+D.latest.map((p,j)=>it(1,j+1,rect(30,72+j*36,840,30,t.bg,'rx="8"')+tx(44,92+j*36,p.name.slice(0,60),t.fg)+tx(856,92+j*36,p.days+'d ago',t.ac,14,'text-anchor="end"'))).join(''),
   top.map(([n,v],j)=>{const h=v/max*120,x=80+j*160;return it(2,j,rect(x,190-h,90,h,t.ac,`rx="8" opacity="${1-j*.15}"`)+tx(x+45,215,n,t.fg,14,'text-anchor="middle"')+tx(x+45,180-h,Math.round(v/sum*100)+'%',t.dim,13,'text-anchor="middle"'))}).join('')];
  return card(240,t,'',scenes.map((b,i)=>`<g class="sc" ${dl(i*4)} opacity="${i?0:1}">${b}</g>`).join(''));
 },
 discord(c,D,t){
  const d=D.discord;
  if(!d)return card(100,t,'discord',tx(28,72,'Add your Discord ID and join discord.gg/lanyard',t.fg));
  const img=(u,x,y,z,r)=>u?`<clipPath id="d${x}"><rect x="${x}" y="${y}" width="${z}" height="${z}" rx="${r}"/></clipPath><image href="${e(u)}" x="${x}" y="${y}" width="${z}" height="${z}" clip-path="url(#d${x})"/>`:'';
  const col={online:'#3ba55d',idle:'#faa81a',dnd:'#ed4245'}[d.status]||'#80848e', cut=v=>String(v||'').slice(0,44);
  return card(180,t,'discord',img(d.avatar,28,56,96,48)+rect(100,128,22,22,col,'rx="11" class="sh"')+img(d.large,170,50,110,16)+img(d.small,254,134,40,20)
   +tx(320,76,cut(d.name),t.fg,26)+tx(320,108,cut(d.title||d.status),t.ac,18)+tx(320,134,cut(d.details),t.dim,15)+tx(320,156,cut(d.state),t.dim,15));
 },
 numbers(c,D,t){
  return card(150,t,'',[['repositories',D.repos],['stars',D.stars],['followers',D.followers]].map(([l,v],i)=>
   number(v,40+i*290,30,t,'n'+i)+tx(40+i*290,115,l,t.dim)).join(''));
 },
 log(c,D,t){
  return card(70+D.latest.length*38,t,'$ git log --graph',rect(36,60,2,Math.max(0,D.latest.length-1)*38,t.line)+D.latest.map((p,i)=>{const y=66+i*38;
   let h=0;for(const ch of p.name)h=(h*31+ch.charCodeAt(0))>>>0;
   return `<g class="in" ${dl(.3+i*.2)}>${rect(32,y-9,10,10,t.ac,i?'':'class="sh"')}${tx(58,y,h.toString(16).padStart(7,'0').slice(0,7),t.ac)}${tx(150,y,'ship: '+p.name.slice(0,60),t.fg)}${tx(872,y,p.days?p.days+'d ago':'today',t.dim,13,'text-anchor="end"')}</g>`}).join(''));
 },
 board(c,D,t){
  const cell=(s,n,x,y,row)=>[...s.toUpperCase().padEnd(n).slice(0,n)].map((ch,i)=>`<g class="fl" ${dl(.2+row*.2+(x/22+i)*.03)}>${rect(x+i*22,y,20,30,t.bg,`rx="3" stroke="${t.line}"`)}${tx(x+i*22+10,y+21,ch,t.fg,17,'text-anchor="middle"')}${rect(x+i*22,y+15,20,1,t.card)}</g>`).join('');
  return card(70+D.latest.length*40,t,'departures: latest work',D.latest.map((p,i)=>cell(p.name,24,28,54+i*40,i)+cell(p.days<30?'ACTIVE':'IDLE',7,718,54+i*40,i)).join(''));
 },
 stack(c,D,t){
  const s=String(c.stack).split(',').map(v=>v.trim()).filter(Boolean).slice(0,24);
  return card(60+Math.ceil(s.length/6)*76,t,'$ ls stack/',s.map((n,i)=>{const x=28+(i%6)*142,y=54+Math.floor(i/6)*76;
   return `<g class="in" ${dl(.2+i*.07)}>${rect(x,y,132,66,t.bg,`rx="10" stroke="${t.line}"`)}${rect(x+12,y+12,8,8,t.ac,`class="sh" ${dl(i*.3)}`)}${tx(x+66,y+46,n.slice(0,13),t.fg,14,'text-anchor="middle"')}</g>`}).join(''));
 },
 activity(c,D,t){
  const max=Math.max(1,...D.weeks.flat());
  return card(190,t,'activity, last 12 months',D.weeks.slice(-53).map((w,x)=>`<g class="f" ${dl(x*.025)}>${w.map((n,y)=>
   `<circle cx="${42+x*15.6}" cy="${62+y*17}" r="${n?(3+3.5*Math.sqrt(n/max)).toFixed(1):2}" fill="${n?t.ac:t.line}"/>`).join('')}</g>`).join(''));
 },
 languages(c,D,t){
  const top=D.langs.slice(0,5), sum=D.langs.reduce((a,l)=>a+l[1],0)||1;
  return card(62+top.length*36,t,'languages',top.map(([n,v],i)=>{const y=56+i*36,w=v/sum*580;
   return tx(28,y+11,n,t.fg)+rect(210,y+3,580,8,t.line,'rx="4"')+rect(210,y+3,Math.max(8,w).toFixed(1),8,t.ac,`rx="4" class="gr" ${dl(.3+i*.15)} opacity="${1-i*.15}"`)+tx(872,y+11,(v/sum*100).toFixed(1)+'%',t.dim,13,'text-anchor="end"')}).join(''));
 }
};
const toData=(user,repos,weeks)=>{
 const own=repos.filter(x=>!x.fork),langs={};
 own.forEach(x=>x.language&&(langs[x.language]=(langs[x.language]||0)+x.size+1));
 return {repos:user.public_repos,followers:user.followers,stars:own.reduce((a,x)=>a+x.stargazers_count,0),weeks,
  langs:Object.entries(langs).sort((a,b)=>b[1]-a[1]),
  latest:own.filter(x=>x.name.toLowerCase()!==user.login.toLowerCase()).sort((a,b)=>b.pushed_at.localeCompare(a.pushed_at)).slice(0,4)
   .map(x=>({name:x.name,url:x.html_url,days:Math.floor((Date.now()-new Date(x.pushed_at))/864e5)}))};
};
const asset=(a,v)=>!v?'':v.startsWith('mp:')?'https://media.discordapp.net/'+v.slice(3):v.startsWith('spotify:')?'https://i.scdn.co/image/'+v.slice(8):`https://cdn.discordapp.com/app-assets/${a.application_id}/${v}.png`;
// SVG shown as an image cannot load external files, so pictures are embedded
const uri=async u=>{if(!u)return '';try{const r=await fetch(u);if(!r.ok)return '';let b='';for(const x of new Uint8Array(await r.arrayBuffer()))b+=String.fromCharCode(x);return `data:${r.headers.get('content-type')};base64,${btoa(b)}`}catch{return ''}};
const discord=async id=>{
 if(!/^\d{15,21}$/.test(id||''))return null;
 const j=await (await fetch('https://api.lanyard.rest/v1/users/'+id)).json();if(!j.success)return null;
 const d=j.data,u=d.discord_user,a=d.activities.find(x=>x.type!==4)||{},st=d.activities.find(x=>x.type===4),sp=d.spotify;
 const [avatar,large,small]=await Promise.all([u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128`:'https://cdn.discordapp.com/embed/avatars/0.png',sp?sp.album_art_url:asset(a,a.assets?.large_image),sp?'':asset(a,a.assets?.small_image)].map(uri));
 return {name:u.global_name||u.username,status:d.discord_status,avatar,large,small,title:sp?sp.song:a.name||st?.state,details:sp?sp.artist:a.details,state:sp?sp.album:a.state};
};
const wrapped={};for(const n in widgets)wrapped[n]=(c,D)=>widgets[n](c,D,{...(THEMES[c.theme]||THEMES.ember),...(c.accent&&{ac:c.accent}),off:c.anim===false});
root.Pixel={widgets:wrapped,toData,discord,THEMES};
if(typeof module!=='undefined')module.exports=root.Pixel;
})(typeof window!=='undefined'?window:globalThis);
