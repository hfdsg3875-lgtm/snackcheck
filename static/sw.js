const CACHE='snackcheck-v10';
const SHELL=['/','/data.js','/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png','/icons/apple-touch-icon.png','/icons/logo.svg','/i18n.js','/langs.js','/lib/qrcode.js','/lib/html5-qrcode.min.js',
  '/fonts/jakarta-400.woff2','/fonts/jakarta-500.woff2','/fonts/jakarta-700.woff2','/fonts/jakarta-800.woff2','/fonts/plexarabic-400.woff2','/fonts/plexarabic-500.woff2','/fonts/plexarabic-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // live data (status, pause switch, products) is never cached
  if(u.pathname.startsWith('/api/'))return;
  // network first so updates show up, cache as offline fallback
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('/'))));
});
