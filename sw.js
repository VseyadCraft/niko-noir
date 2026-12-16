const cache='niko-noir-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./style.css','./game.js','./sound.js','./story.js','./app.webmanifest','./apple.png','./icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>/^niko-noir-v\d+$/.test(k)&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).href.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)))});
