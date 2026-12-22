var N='scheda-v12';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(N).then(function(c){return c.addAll(['./','index.html'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=N}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener('fetch',function(e){e.respondWith(caches.open(N).then(function(c){return c.match(e.request)}).then(function(r){return r||fetch(e.request)}))});
