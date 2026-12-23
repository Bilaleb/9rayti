/* 9rayti service worker — offline lessons, vault, flashcards, plan and exams */
const CACHE = "9rayti-v27";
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
  // All /_next/static/chunks/app/* chunk files, so link prefetches
  // for routes not shown in visited page HTML also work offline.
  "/_next/static/chunks/app/_not-found/page-9fcc0e69e28d462f.js",
  "/_next/static/chunks/app/ai/page-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/chat/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/correct/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/essay/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/explain-back/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/reminders/public-key/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/reminders/send/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/reminders/subscribe/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/api/report/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/arena/page-b04f5d9fd65ee594.js",
  "/_next/static/chunks/app/bac-libre/page-4a63b702a317e754.js",
  "/_next/static/chunks/app/bookmarks/page-0aded85edc9a08b4.js",
  "/_next/static/chunks/app/chat/page-485d400b0185f662.js",
  "/_next/static/chunks/app/checkpoint/page-86db34d8f678743b.js",
  "/_next/static/chunks/app/correct/page-afc65de306cd40e2.js",
  "/_next/static/chunks/app/downloads/page-e5118094504800f0.js",
  "/_next/static/chunks/app/essay/page-b08cce7bc043ff9d.js",
  "/_next/static/chunks/app/exam-archive/page-db18aa212f99f85e.js",
  "/_next/static/chunks/app/exam/[id]/page-bed8aff52c6359e7.js",
  "/_next/static/chunks/app/exam/page-d79e067686834657.js",
  "/_next/static/chunks/app/explain-back/page-ae5746dc7901f53b.js",
  "/_next/static/chunks/app/flashcards/page-faae2312b732f52f.js",
  "/_next/static/chunks/app/labs/page-92518f62ce6e7265.js",
  "/_next/static/chunks/app/layout-0360615a50b9c74c.js",
  "/_next/static/chunks/app/lessons/[slug]/page-bb2a24531121a96d.js",
  "/_next/static/chunks/app/lessons/page-50d302db1e69ff80.js",
  "/_next/static/chunks/app/login/page-965635f004cf605c.js",
  "/_next/static/chunks/app/mistakes/page-27ccb072b4330dd9.js",
  "/_next/static/chunks/app/more/page-41b1a77f49dc794e.js",
  "/_next/static/chunks/app/offline/page-05e4498a154f7f69.js",
  "/_next/static/chunks/app/page-ea92d1d05849f31e.js",
  "/_next/static/chunks/app/plan/page-4ce13162d389410d.js",
  "/_next/static/chunks/app/progress-report/page-be806d076041929b.js",
  "/_next/static/chunks/app/readiness/page-a27c9bf4e0dab896.js",
  "/_next/static/chunks/app/recall/page-4dd08572e48cac1e.js",
  "/_next/static/chunks/app/report/page-af5da2d608f12501.js",
  "/_next/static/chunks/app/reset-password/page-411a62b2c729ee56.js",
  "/_next/static/chunks/app/review/page-185a2538b88c8341.js",
  "/_next/static/chunks/app/search/page-ae685398d4ccd307.js",
  "/_next/static/chunks/app/simulator/page-bedbc29c8d855f26.js",
  "/_next/static/chunks/app/stats/page-2532dd6cfe5bf9f4.js",
  "/_next/static/chunks/app/sw-manifest/route-e77301beb98d6b2d.js",
  "/_next/static/chunks/app/timed-exam/page-b69632480d87eea9.js",
  "/_next/static/chunks/app/tools/page-3bdada237d83d642.js",
  "/_next/static/chunks/app/vault/page-aa259952de468425.js",
  "/_next/static/chunks/app/weak-training/page-decab33f0e2cd7b5.js",
  "/_next/static/chunks/app/weekly-test/page-107e894fb83c47b1.js",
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
  const title = typeof data.title === "string" && data.title ? data.title : "9rayti";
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
