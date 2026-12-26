// Офлайн-кэш приложения. При обновлении файлов увеличьте версию.
const CACHE='polkan-v12';
const FILES=['./','index.html','manifest.webmanifest','zxing.min.js','fonts/onest-cyrillic.woff2','fonts/onest-latin.woff2','fonts/jetbrains-mono-latin.woff2','photos/00001144206.jpg','photos/00001196355.jpg','photos/00001203117.jpg','photos/00001087420.jpg','photos/00001150932.jpg','photos/00001177801.jpg','photos/00001098413.jpg','photos/00001210056.jpg','photos/00001034771.jpg','photos/00001221390.jpg','photos/00001189004.jpg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
