const scope = self.registration.scope;
const prefix = `hide-zap:${scope}:`;
const cacheName = `${prefix}24:BUILD_REVISION`;
const entry = scope;
const files = [entry,...['game.css','three.js','surfaces.js','characters.js','setpieces.js','scenes.js','districts.js','gravity.js','lookout.js','sound.js','zh.js','game.js','manifest.json','icon.svg','icon-180.png','icon-192.png','icon-512.png'].map(file=>new URL(file,scope).href)];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name!==cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const {request}=event;
  if (request.method!=='GET') return;
  let key=request.url;
  if (request.mode==='navigate') {
    const url=new URL(key);
    url.search='';
    if (url.href===scope || url.href===new URL('index.html',scope).href) key=entry;
  }
  if (!files.includes(key)) return;
  event.respondWith(caches.open(cacheName).then(async cache=>await cache.match(key) ?? fetch(request)));
});
