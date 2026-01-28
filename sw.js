const CACHE_NAME = 'viva-estudio-v7-cache';

// Lista de archivos indispensables para que la app abra sin señal
const assets = [
  './',
  './index.html',
  './manifest.json',
  './VIVAICONO.png',
  'https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&display=swap'
];

// 1. INSTALACIÓN: Guarda los archivos en el equipo
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('VIVA APP: Archivos guardados en memoria local');
        return cache.addAll(assets);
      })
  );
});

// 2. ACTIVACIÓN: Limpia memorias viejas si actualizas la versión
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      );
    })
  );
});

// 3. FETCH: El "cartero" que decide si usar internet o la memoria
self.addEventListener('fetch', event => {
    // No cachear las peticiones a la nube (Google Scripts) para evitar errores de envío
    if (event.request.url.includes('google.com') || event.request.url.includes('googleusercontent.com')) {
        return fetch(event.request);
    }

    event.respondWith(
      caches.match(event.request)
        .then(response => {
          // Si está en memoria, lo entrega. Si no, lo busca en la red.
          return response || fetch(event.request);
        })
    );
});