self.addEventListener('install', (e)=>{
  e.waitUntil(caches.open('deskwarrior-v2').then(cache=>cache.addAll([
    './',
    './index.html',
    './manifest.webmanifest',
    './icon.svg',
    './assets/gifs/incline-pushups.gif',
    './assets/gifs/glute-bridge.gif',
    './assets/gifs/wall-sit-calf.gif',
    './assets/gifs/plank-taps.gif',
    './assets/gifs/pullups.gif',
    './assets/gifs/split-squat.gif',
    './assets/gifs/knee-raises.gif',
    './assets/gifs/snow-angels.gif',
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/lucide@latest/dist/umd/lucide.js'
  ])));
});
self.addEventListener('fetch', (e)=>{
  e.respondWith((async()=>{
    const cached = await caches.match(e.request);
    if(cached) return cached;
    try { return await fetch(e.request); } catch(e2){ return caches.match('./index.html'); }
  })());
});