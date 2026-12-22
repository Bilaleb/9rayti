/* 9rayti service worker — offline lessons, vault, flashcards, plan and exams */
const CACHE = "9rayti-v18";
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
  "/exam-archive",
  "/bac-libre",
  "/stats",
  "/offline",
  "/more",
  "/downloads",
  "/report",
  "/plan",
  "/recall",
  "/review",
  "/readiness",
  "/weak-training",
  "/timed-exam",
  "/weekly-test",
  "/progress-report",
  "/explain-back",
  "/mistakes",
  "/bookmarks",
  "/search",
  "/simulator",
  "/essay",
  "/ai",
  "/manifest.webmanifest",
  "/icon.png",
  "/favicon-32.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-1024.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
];

async function collectPageAssets(response, assets) {
  // Collect the page's JS/CSS chunks so cached pages can hydrate offline.
  try {
    const html = await response.text();
    const pattern = /(?:src|href)="(\/_next\/static\/[^"]+)"/g;
    let match;
    while ((match = pattern.exec(html))) {
      assets.add(match[1].replace(/&amp;/g, "&"));
    }
  } catch {
    /* ignore malformed HTML */
  }
}

async function precache(cache) {
  const assets = new Set();
  // Individual adds: one failure must not break the whole install.
  await Promise.allSettled(
    PRECACHE.map(async (url) => {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) throw new Error(`precache failed: ${url}`);
      await cache.put(url, response.clone());
      await collectPageAssets(response.clone(), assets);
    })
  );
  await Promise.allSettled(Array.from(assets).map((url) => cache.add(url)));
  // Lessons and exams are cached at runtime when the student visits them,
  // so install stays fast and visited pages open offline.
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

function putInCache(key, response) {
  if (!response || !response.ok) return;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(key, copy)).catch(() => {});
}

async function matchPath(pathname) {
  return caches.match(pathname);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // AI endpoints are never cached: always live.
  if (url.pathname.startsWith("/api/")) return;

  // Next.js App Router RSC requests. Cache the payload under a stable key so
  // links between visited pages keep working offline.
  const isRsc =
    request.headers.get("RSC") === "1" || url.searchParams.has("_rsc");
  if (isRsc) {
    const key = `${url.origin}${url.pathname}?__rsc`;
    event.respondWith(
      (async () => {
        const network = fetch(request)
          .then((response) => {
            putInCache(key, response);
            return response;
          })
          .catch(() => null);
        const timeout = new Promise((resolve) =>
          setTimeout(() => resolve(null), NAV_TIMEOUT_MS)
        );
        const fresh = await Promise.race([network, timeout]);
        if (fresh) return fresh;
        const cached = await caches.match(key);
        if (cached) return cached;
        return (await network) || new Response("", { status: 503, statusText: "Offline" });
      })()
    );
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const network = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              putInCache(request, response);
              // Ignore tracking/query params when saving the page shell.
              putInCache(url.origin + url.pathname, response.clone());
            }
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

        // Prefer the exact visited page; otherwise show the offline screen
        // instead of silently rendering the home page at another URL.
        const cached =
          (await caches.match(request)) ||
          (await matchPath(url.pathname)) ||
          (url.pathname === "/" ? await matchPath("/") : null) ||
          (await matchPath("/offline"));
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
          fetch(request)
            .then((response) => {
              putInCache(request, response);
              return response;
            })
            .catch(() => cached || Response.error())
      )
    );
  }
});

// Daily reminder click: focus an open tab or open the daily plan.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const target = typeof data.url === "string" ? data.url : "/plan";
  event.waitUntil(
    (async () => {
      const windows = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      for (const client of windows) {
        if ("focus" in client) {
          await client.focus();
          if ("navigate" in client) {
            try {
              await client.navigate(target);
            } catch {
              /* cross-origin or closed window */
            }
          }
          return;
        }
      }
      if (self.clients.openWindow) await self.clients.openWindow(target);
    })()
  );
});
