// network first, cached copy when offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open('krill').then((c) => fetch(e.request, { cache: 'no-cache' })
    .then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })
    .catch(() => c.match(e.request))));
});
