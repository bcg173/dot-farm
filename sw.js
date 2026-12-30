const PREFIX='dot-farm:'+self.registration.scope+':';
const CACHE=PREFIX+'3.9.2';
const ROOT=new URL('./',self.location.href);
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','audio/morning.mp3','audio/day.mp3','audio/evening.mp3','audio/night.mp3'].map(a=>new URL(a,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin)return;if(e.request.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===ROOT.pathname+'index.html')){e.respondWith((async()=>{let c=await caches.open(CACHE);try{let r=await fetch(e.request,{cache:'no-cache'});if(r.ok){return r}}catch{}return await c.match(ASSETS[0])||Response.error()})());return}if(ASSETS.includes(u.href))e.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(u.href)||fetch(e.request)})())});
