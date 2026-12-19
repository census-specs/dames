/* Service worker de Dames Néon.
   Change le numéro de VERSION à chaque mise à jour des icônes ou du manifeste.
   La page index.html est toujours demandée en ligne d'abord, donc une nouvelle version du jeu arrive seule. */
const VERSION='2';
const CACHE='dames-neon-v'+VERSION;
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/favicon.png','icons/icon.svg'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('dames-neon-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
const timeout=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('lent')),ms);p.then(v=>{clearTimeout(t);res(v)},e=>{clearTimeout(t);rej(e)});});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    if(url.pathname.includes('/musique/'))return;               /* les musiques sont gérées par la page (Cache API) */
    if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
      e.respondWith((async()=>{const c=await caches.open(CACHE);
        try{const r=await timeout(fetch(req),4000);if(r.ok)c.put('index.html',r.clone());return r;}
        catch(err){return (await c.match('index.html'))||(await c.match('./'))||Response.error();}})());
      return;}
    e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(req,{ignoreSearch:true});
      if(hit)return hit;
      try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r;}catch(err){return Response.error();}})());
    return;}
  if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){          /* police : en cache après la première visite en ligne */
    e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(req);
      const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque')c.put(req,r.clone());return r;}).catch(()=>null);
      return hit||(await net)||Response.error();})());
  }
});
