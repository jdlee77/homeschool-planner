// Keeps a copy of the app, never the family's plan, so the site opens without the internet. Online, the newest version always wins.
const KEEP = 'homeschool-planner'
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(KEEP).then(c => c.add('./'))) })
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && !r.redirected) { const copy = r.clone(); e.waitUntil(caches.open(KEEP).then(c => c.put('./', copy))) }
    return r
  }).catch(async () => (await caches.match('./')) ?? Response.error()))
})
