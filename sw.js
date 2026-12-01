const VERSION = "v1";
const ARCHIVOS_BASE = ["./", "./index.html", "./manifest.json", "./MonedaCambianteIcono.png"];

// 1. Instalación: guarda los archivos en la memoria del teléfono
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(ARCHIVOS_BASE))
  );
  self.skipWaiting();
});

// 2. Activación: borra versiones viejas si cambiaste el número de VERSION
self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((claves) =>
      Promise.all(
        claves.filter((clave) => clave !== VERSION).map((clave) => caches.delete(clave))
      )
    )
  );
});

// 3. Peticiones: intenta traer lo nuevo de internet; si no hay señal, usa la copia guardada
self.addEventListener("fetch", (evento) => {
  evento.respondWith(
    fetch(evento.request).catch(() => caches.match(evento.request))
  );
});