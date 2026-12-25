/* Leitura Big Home: abre sem internet. A raiz do site é o app de Escalas,
   por isso aqui só se apagam caches com o prefixo deste app. */
const PREFIXO='bhbiblia-', CACHE=PREFIXO+'0fb96e1b35';
const LOCAIS=['./','manifest.webmanifest','icon-192.png','icon-512.png','topo.jpg','CreatoDisplay-Regular.otf','CreatoDisplay-Medium.otf','CreatoDisplay-Black.otf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LOCAIS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXO)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const chave=r.mode==='navigate'?self.registration.scope:r;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const g=await c.match(chave,{ignoreSearch:true});
    if(g)return g;
    const resp=await fetch(r);
    if(resp.ok)c.put(chave,resp.clone());
    return resp;
  }));
});
