// public/sw.js
//
// Service worker mínimo para que la app sea instalable y abra rápido:
//  - Navegación: red primero; si no hay conexión, sirve la última página guardada.
//  - Archivos estáticos (JS/CSS/íconos): caché primero.
//  - Nunca cachea llamadas a Supabase ni a la API de la tasa de cambio.

const CACHE = 'marketplace-v3';
// Carpeta donde vive la app ('/' en dominio propio, '/repo/' en GitHub Pages)
const BASE = new URL('./', self.location).pathname;

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((c) => c.addAll([BASE, BASE + 'manifest.webmanifest'])));
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return; // Supabase, dolarapi, imágenes externas: siempre red

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((res) => {
                    const copia = res.clone();
                    caches.open(CACHE).then((c) => c.put(BASE, copia));
                    return res;
                })
                .catch(() => caches.match(BASE)),
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => cached || fetch(request).then((res) => {
            if (res.ok && (url.pathname.startsWith(BASE + 'assets/') || url.pathname.startsWith(BASE + 'icons/'))) {
                const copia = res.clone();
                caches.open(CACHE).then((c) => c.put(request, copia));
            }
            return res;
        })),
    );
});

// Al tocar la notificación de un pedido nuevo, abre (o enfoca) el panel
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const destino = event.notification.data?.url || BASE + 'dashboard';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ventanas) => {
            const abierta = ventanas.find((v) => new URL(v.url).pathname === destino);
            return abierta ? abierta.focus() : self.clients.openWindow(destino);
        }),
    );
});

// Preparado para push con la app cerrada (fase con Supabase + Web Push)
self.addEventListener('push', (event) => {
    const datos = event.data?.json?.() || {};
    event.waitUntil(self.registration.showNotification(datos.titulo || 'Pedido nuevo', {
        body: datos.cuerpo || 'Tienes un pedido nuevo.',
        icon: BASE + 'icons/icon-192.png',
        badge: BASE + 'icons/icon-192.png',
        tag: 'pedido',
        renotify: true,
        data: { url: datos.url || BASE + 'dashboard' },
    }));
});
