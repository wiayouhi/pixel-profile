// Cloudflare Worker: ตั้ง KV binding ชื่อ COUNTER
const F=['75557','26227','71747','71717','55711','74717','74757','71111','75757','75717'];
export default { async fetch(req, env) {
  if (new URL(req.url).pathname !== '/') return new Response('', {status:404});
  const n = Number(await env.COUNTER.get('n') || 0) + 1;
  await env.COUNTER.put('n', String(n));
  let out='';
  [...String(n).padStart(6,'0')].forEach((d,i)=>[...F[d]].forEach((row,y)=>[4,2,1].forEach((b,x)=>{
    if(+row&b) out+=`<rect class="d" style="animation-delay:${i*.15}s" x="${14+(i*4+x)*8}" y="${14+y*8}" width="8" height="8" fill="#ff6fb5"/>`;})));
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="212" height="68" shape-rendering="crispEdges"><style>.d{animation:b 2s steps(2) infinite}@keyframes b{50%{opacity:.55}}</style><rect width="212" height="68" fill="#17153b"/>${out}</svg>`,
    {headers:{'Content-Type':'image/svg+xml','Cache-Control':'no-cache, no-store, max-age=0'}});
}};
