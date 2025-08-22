// Service Worker para Período de Carmi
const CACHE_NAME = 'periodo-carmi-v1';
const urlsToCache = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './manifest.json',
  './images/kuromi-happy.png.jpg',
  './images/kuromi-devil.png.jpg',
  './images/melody-cute.png.jpg',
  './images/kuromi-sitting.png.jpg',
  './images/kuromi-crying.png.jpg.jpg',
  './images/kuromi-love.png.jpg.jpg',
  './images/kuromi-melody-friends.png.jpg.jpg',
  './images/kuromi-mini.png.jpg.jpg',
  './images/melody-strawberry.png.jpg.jpg',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
];

// Instalar el service worker
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptar solicitudes de red
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Cache hit - devolver respuesta
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Actualizar el service worker
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
