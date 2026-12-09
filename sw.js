'use strict';
// Isolate caches from other repositories hosted on the same github.io origin.
const PREFIX='grpv-launcher:'+self.registration.scope+':';
const CACHE=PREFIX+'3.2-pages.2';
const FILES=['index.html','launcher-v2.js','manifest-v2.webmanifest','GOLD%20LOGO.svg','icon-192.png','icon-512.png'];
const ASSETS=FILES.map(p=>new URL(p,self.registration.scope).href);
const HOME=ASSETS[0];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
  if(e.request.mode==='navigate'){
    // Network first; never store live CRM content or arbitrary responses.
    e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(HOME))));
  }else if(ASSETS.includes(u.href)){
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
  }
});
