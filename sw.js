var N='scheda-web-v21';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(N).then(function(c){return c.addAll(['./','index.html','icon-180.png','icon-512.png','manifest.webmanifest'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=N}).map(function(x){return caches.delete(x)}))}))});
self.addEventListener('fetch',function(e){e.respondWith(caches.open(N).then(function(c){return c.match(e.request,{ignoreSearch:true})}).then(function(r){return r||fetch(e.request)}))});
