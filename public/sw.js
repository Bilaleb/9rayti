/* 9rayti service worker — offline lessons, vault, flashcards and quizzes */
const CACHE = "9rayti-v13";
const MANIFEST = "/sw-manifest";
const NAV_TIMEOUT_MS = 4000;

const PRECACHE = [
  "/",
  "/chat",
  "/correct",
  "/lessons",
  "/flashcards",
  "/checkpoint",
  "/tools",
  "/vault",
  "/exam",
  "/bac-libre",
  "/stats",
  "/offline",
  "/more",
  "/downloads",
  "/report",
  "/manifest.webmanifest",
  "/icon.png",
  "/favicon-32.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-1024.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
];

async function precache(cache) {
  // Individual adds: one failure must not break the whole install.
  await Promise.allSettled(PRECACHE.map((url) => cache.add(url)));

  // Lesson and exam slugs come from the app itself, so new content is
  // precached without editing this file.
  try {
    const response = await fetch(MANIFEST, { cache: "no-store" });
    if (!response.ok) return;
    const { lessons = [], exams = [] } = await response.json();
    const routes = [
      ...lessons.map((slug) => `/lessons/${slug}`),
      ...exams.map((id) => `/exam/${id}`),
    ];
    await Promise.allSettled(routes.map((url) => cache.add(url)));
  } catch {
    // Manifest unreachable: runtime caching still fills pages as visited.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then(precache)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") self.skipWaiting();
});

function putInCache(request, response) {
  if (!response || !response.ok) return;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(request, copy));
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // AI endpoints are never cached: always live.
  if (url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const network = fetch(request)
          .then((response) => {
            putInCache(request, response);
            return response;
          })
          .catch(() => null);

        // Do not block a slow connection forever: use the cached page
        // after a short wait, then update it in the background.
        const timeout = new Promise((resolve) =>
          setTimeout(() => resolve(null), NAV_TIMEOUT_MS)
        );
        const fresh = await Promise.race([network, timeout]);
        if (fresh) return fresh;

        const cached =
          (await caches.match(request)) ||
          (await caches.match(url.pathname)) ||
          (await caches.match("/")) ||
          (await caches.match("/offline"));
        return cached || Response.error();
      })()
    );
    return;
  }

  const isStatic =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image") ||
    /\.(?:css|js|woff2?|ttf|svg|png|jpg|jpeg|webp|ico)$/.test(url.pathname);

  if (isStatic) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            putInCache(request, response);
            return response;
          })
      )
    );
  }
});
