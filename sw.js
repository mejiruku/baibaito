const cacheName='baibaito-static-2f7b4dd73f35f7'
const assets=["/app.webmanifest","/assets/Analytics-BVpM_xrA.js","/assets/charts-g2E5Nrsk.js","/assets/firebase-CNrzsopz.js","/assets/index-B35wQBCs.js","/assets/index-CGHUywvQ.css","/icons/apple.png","/icons/icon-192.png","/icons/icon-512.png","/index.html","/mark.svg"]
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(assets))))
self.addEventListener('message',e=>{if(e.data==='ACTIVATE')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('baibaito-static-')&&key!==cacheName)await caches.delete(key);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==self.location.origin)return
 if(e.request.mode==='navigate'){e.respondWith(caches.open(cacheName).then(async c=>(await c.match('/index.html'))||fetch(e.request)));return}
 if(!url.search&&assets.includes(url.pathname))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(url.pathname))||fetch(e.request)))
})

