/* 9raya+ service worker — offline lessons, vault, flashcards, plan and exams */
const CACHE = "9rayti-v31";
const NAV_TIMEOUT_MS = 4000;

const PRECACHE = [
  "/",
  "/chat",
  "/correct",
  "/lessons",
  "/labs",
  "/arena",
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
  "/study-plan",
  "/upgrades",
  "/whats-new",
  "/more-legacy",
  "/pdf-viewer",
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
  "/favicon.ico",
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

function isPageRoute(path) {
  try {
    const pathname = new URL(path, self.location.origin).pathname;
    return !/\.[a-z0-9]+$/i.test(pathname);
  } catch {
    return false;
  }
}

async function precacheRsc(cache, path) {
  // Cache the App Router flight payload under the same key as runtime RSC
  // requests, so Link prefetches and client navigation work offline too.
  const pageUrl = new URL(path, self.location.origin);
  try {
    const response = await fetch(path, {
      cache: "no-store",
      headers: { RSC: "1" },
    });
    if (!response.ok) return;
    await cache.put(`${pageUrl.origin}${pageUrl.pathname}?__rsc`, response);
  } catch {
    /* the page HTML is still cached; RSC is fetched again when online */
  }
}

function collectCssAssets(cssUrl, css, assets) {
  // Fonts and other media referenced from CSS (like KaTeX math fonts) are not
  // in the HTML, so collect them from url(...) values too.
  const pattern = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
  let match;
  while ((match = pattern.exec(css))) {
    const raw = match[2].trim();
    if (!raw || raw.startsWith("data:") || raw.startsWith("blob:") || raw.startsWith("#")) {
      continue;
    }
    try {
      const resolved = new URL(raw, new URL(cssUrl, self.location.origin));
      if (resolved.origin !== self.location.origin) continue;
      if (resolved.pathname.startsWith("/api/")) continue;
      assets.add(resolved.pathname + resolved.search);
    } catch {
      /* ignore malformed url() */
    }
  }
}

async function cacheAsset(cache, url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`asset cache failed: ${url}`);
  await cache.put(url, response.clone());
  return response;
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
      if (isPageRoute(url)) await precacheRsc(cache, url);
    })
  );
  const pageAssets = Array.from(assets);
  await Promise.allSettled(
    pageAssets.map(async (url) => {
      const response = await cacheAsset(cache, url);
      if (/\.css(?:$|\?)/.test(url)) {
        try {
          collectCssAssets(url, await response.text(), assets);
        } catch {
          /* ignore unreadable CSS */
        }
      }
    })
  );
  const mediaAssets = Array.from(assets).filter((url) => !pageAssets.includes(url));
  await Promise.allSettled(mediaAssets.map((url) => cacheAsset(cache, url)));
  // Cache the app route chunk files listed in sw-app-chunks.json.
  try {
    const manifestResponse = await fetch('/sw-app-chunks.json', {
      cache: 'no-store',
    });
    if (manifestResponse.ok) {
      const chunkUrls = await manifestResponse.json();
      await Promise.allSettled(chunkUrls.map(async (url) => cacheAsset(cache, url)));
    }
  } catch {
    /* the chunk files are awaited before the offline cut anyway */
  }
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

function urlBase64ToUint8Array(value) {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let index = 0; index < raw.length; index += 1) {
    output[index] = raw.charCodeAt(index);
  }
  return output;
}

// Server push reminder: show the notification even when the app is closed.
function safeNotificationUrl(value) {
  if (typeof value !== "string") return "/plan";
  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return "/plan";
  return trimmed;
}

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = {};
  }
  if (!data || typeof data !== "object") data = {};
  const title = typeof data.title === "string" && data.title ? data.title : "9raya+";
  const options = {
    body: typeof data.body === "string" ? data.body : "",
    icon: typeof data.icon === "string" ? data.icon : "/icon-192.png",
    badge: typeof data.badge === "string" ? data.badge : "/favicon-32.png",
    tag: typeof data.tag === "string" ? data.tag : "9rayti-daily-reminder",
    data: { url: safeNotificationUrl(data.url) },
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// Browser rotated the push subscription: save the new endpoint.
self.addEventListener("pushsubscriptionchange", (event) => {
  event.waitUntil(
    (async () => {
      try {
        let subscription = event.newSubscription;
        if (!subscription) {
          const response = await fetch("/api/reminders/public-key", { cache: "no-store" });
          if (!response.ok) return;
          const data = await response.json();
          if (!data || typeof data.publicKey !== "string" || !data.publicKey) return;
          subscription = await self.registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(data.publicKey),
          });
        }
        const json = subscription.toJSON ? subscription.toJSON() : null;
        const oldEndpoint = event.oldSubscription && event.oldSubscription.endpoint;
        if (!oldEndpoint || !json || !json.endpoint || !json.keys) return;
        await fetch("/api/reminders/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            endpoint: json.endpoint,
            keys: json.keys,
            oldEndpoint,
          }),
        });
      } catch {
        /* the app syncs the subscription on its next open */
      }
    })()
  );
});

// Daily reminder click: focus an open tab or open the daily plan.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const target = safeNotificationUrl(data.url);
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
