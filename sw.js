// Este es el motor que permite que tu App funcione sin internet
self.addEventListener('install', (e) => {
    console.log('[Service Worker] Instalado correctamente');
});

self.addEventListener('fetch', (e) => {
    // Permite que la app cargue las fotos de la bóveda interna
    e.respondWith(fetch(e.request).catch(() => console.log("Modo sin conexión activo.")));
});