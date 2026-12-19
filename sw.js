// Labyrinth: Blood & Iron v0.80 — scoped offline shell.
// Per-project cache name prevents one GitHub Pages game from touching another project's caches.
'use strict';
const ROOT=self.registration.scope;
const PREFIX='labyrinth-shell:'+ROOT+':';
const CACHE=PREFIX+'v080';
const SHELL=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'].map(p=>new URL(p,ROOT).href);
const INDEX=SHELL[0], ASSETS=new Set(SHELL.slice(1));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||!url.href.startsWith(ROOT))return;
 const rootPath=new URL(ROOT).pathname;
 const isGamePage=request.mode==='navigate'&&(url.pathname===rootPath||url.pathname===rootPath+'index.html');
 if(isGamePage){
  // Online visits fetch the newest release; offline opens the most recently cached game.
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{
    const response=await fetch(request,{cache:'no-store'});
    if(response.ok){await cache.put(INDEX,response.clone());return response;}
    return (await cache.match(INDEX))||response;
   }catch(error){
    const cached=await cache.match(INDEX);if(cached)return cached;
    return new Response('Labyrinth needs one online visit before offline play.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   }
  })());
 }else if(ASSETS.has(url.href)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const cached=await cache.match(request);if(cached)return cached;
   const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;
  })());
 }
});
