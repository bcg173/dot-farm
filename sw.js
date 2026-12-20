const PREFIX='dot-farm:'+self.registration.scope+':';
const CACHE=PREFIX+'3.2.1';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;const u=new URL(e.request.url);const root=new URL('./',self.location.href);if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html')){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')));return}if(ASSETS.some(a=>new URL(a,root).href===u.href))e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));});