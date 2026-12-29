const CACHE_PREFIX='sath105-pwa:'+self.registration.scope+':';
const CACHE=CACHE_PREFIX+'70104139a4aae9d2';
const OFFLINE=new URL('./offline.html',self.location.href).href;
const APP=new URL('./index.html',self.location.href);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.add(new Request(OFFLINE,{cache:'reload'}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.mode!=='navigate'||url.origin!==APP.origin||![APP.pathname,new URL('./',APP).pathname].includes(url.pathname))return;
 event.respondWith(fetch(event.request).catch(()=>caches.open(CACHE).then(cache=>cache.match(OFFLINE))));
});
