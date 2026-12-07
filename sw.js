const cacheName = 'baibaito-static-689a534c039ad1'
const assets = ["/app.webmanifest","/assets/Analytics-DHx79Btb.js","/assets/charts-CLdwrMzI.js","/assets/firebase-CNrzsopz.js","/assets/index-CGFbF9Vo.js","/assets/index-DgzuJtp8.css","/assets/react-C6J9x9wS.js","/icons/apple.png","/icons/icon-192.png","/icons/icon-512.png","/index.html","/mark.svg"]
self.addEventListener('install', (e) =>
  e.waitUntil(caches.open(cacheName).then((c) => c.addAll(assets))),
)
self.addEventListener('message', (e) => {
  if (e.data === 'ACTIVATE') self.skipWaiting()
})
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('baibaito-static-') && key !== cacheName) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return
  if (e.request.mode === 'navigate') {
    e.respondWith(
      (async () => {
        try {
          const res = await fetch(e.request)
          if (res && res.ok) return res
        } catch {}
        return caches
          .open(cacheName)
          .then(async (c) => (await c.match('/index.html')) || fetch(e.request))
      })(),
    )
    return
  }
  if (!url.search && assets.includes(url.pathname))
    e.respondWith(
      caches.open(cacheName).then(async (c) => (await c.match(url.pathname)) || fetch(e.request)),
    )
})
