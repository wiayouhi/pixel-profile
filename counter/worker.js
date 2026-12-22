// Cloudflare Worker. Add a KV binding named COUNTER. Color: ?c=ff5a36
export default { async fetch(req, env) {
  const url = new URL(req.url);
  if (url.pathname !== '/') return new Response('', { status: 404 });
  const n = Number(await env.COUNTER.get('n') || 0) + 1;
  await env.COUNTER.put('n', String(n));
  const color = /^[0-9a-f]{6}$/i.test(url.searchParams.get('c')) ? url.searchParams.get('c') : 'ff5a36';
  const digits = [...String(n).padStart(6, '0')].map((d, i) => {
    const end = 20 + Number(d), x = 16 + i * 36;
    let col = '';
    for (let j = 0; j <= end; j++) col += `<text x="${x + 15}" y="${46 + j * 48}">${j % 10}</text>`;
    return `<rect x="${x}" y="10" width="30" height="48" rx="6" fill="#171717"/><g class="r" style="transform:translateY(-${end * 48}px);animation-delay:${i * .12}s">${col}</g>`;
  }).join('');
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" width="246" height="68" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="32" font-weight="700" text-anchor="middle">
<style>.r{animation:r 2.2s cubic-bezier(.2,.8,.2,1) both}@keyframes r{from{transform:translateY(0)}}</style>
<rect width="246" height="68" rx="12" fill="#0a0a0a"/><clipPath id="k"><rect y="10" width="246" height="48"/></clipPath><g clip-path="url(#k)" fill="#${color}">${digits}</g></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-cache, no-store, max-age=0' } });
}};
