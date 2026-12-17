/* Service worker di Pausa. VERSION cambia a ogni build: così i telefoni
   riconoscono la nuova versione. Non tocca mai i dati personali (localStorage). */
const VERSION = "pausa-1.5.0-5a298eb4";
const SHELL = ["./", "index.html", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png", "icons/favicon-32.png"].concat([]);
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const withTimeout = (p, ms) => new Promise((res, rej) => {
  const t = setTimeout(() => rej(new Error("timeout")), ms);
  p.then(v => { clearTimeout(t); res(v); }, er => { clearTimeout(t); rej(er); });
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Font: dalla cache se ci sono, altrimenti rete (e li salva per l'offline)
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(req, copy));
      return res;
    }).catch(() => hit)));
    return;
  }
  if (url.origin !== location.origin) return;

  // Pagina: rete per prima (entro 4 secondi), così si vedono gli aggiornamenti; altrimenti cache
  if (req.mode === "navigate") {
    e.respondWith(withTimeout(fetch(req.url, { cache: "no-cache" }), 4000).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); }
      return res;
    }).catch(() => caches.match("index.html")));
    return;
  }

  // Altri file dell'app: cache per prima, aggiornata in secondo piano
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req, { cache: "no-cache" }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
