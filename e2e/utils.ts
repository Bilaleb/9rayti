import { expect, type Page } from '@playwright/test';
import type { Profile } from '../lib/types';

export const STATE_KEY = '9rayti:state:v1';
export const LABS_KEY = '9rayti_labs_v1';
export const GUIDED_KEY = '9rayti_guided_v1';
export const VIEWPORT = { width: 390, height: 844 };

export type UiLang = 'fr' | 'ar';

export function testProfile(patch: Partial<Profile> = {}): Profile {
  return {
    level: '2bac',
    track: 'pc',
    name: 'Test',
    onboarded: true,
    ...patch,
  };
}

/**
 * Seed language, profile and empty feature storage once, on the app origin.
 * Later navigations and reloads keep the state changes made by the app.
 */
export async function seedApp(
  page: Page,
  opts: { lang: UiLang; profile?: Profile; clearKeys?: string[] }
) {
  await page.setViewportSize(VIEWPORT);
  await page.goto('/');
  await page.evaluate(
    ({ key, lang, profile, clearKeys }) => {
      localStorage.clear();
      localStorage.setItem(
        key,
        JSON.stringify({
          profile,
          lang,
          langUpdatedAt: new Date().toISOString(),
          streakCount: 1,
          lastVisit: null,
          lastLessonDate: null,
          completed: [],
          quiz: {},
          exams: {},
          soundOn: true,
        })
      );
      for (const storageKey of clearKeys) localStorage.removeItem(storageKey);
    },
    {
      key: STATE_KEY,
      lang: opts.lang,
      profile: opts.profile ?? testProfile(),
      clearKeys: opts.clearKeys ?? [],
    }
  );
  // Reload so the seeded language and profile are applied by the store.
  await page.reload();
}

/**
 * Deterministic wait for the Next.js RSC and link prefetch responses.
 * RSC requests carry the `rsc: 1` header or an `_rsc` search param.
 * Link prefetches fetch the static chunks (app route chunks and shared
 * chunks).
 * Other in-flight requests are not waited for: they are not prefetches,
 * and the service worker serves the pages offline from its cache.
 */
export async function waitForPrefetches(page: Page) {
  await page.waitForFunction(() => {
    const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    for (const entry of entries) {
      if (entry.responseEnd) continue;
      const url = new URL(entry.name, location.origin);
      if (url.searchParams.has('_rsc') || url.pathname.includes('/_rsc')) return false;
      if (url.pathname.startsWith('/_next/static/chunks/')) return false;
    }
    return true;
  });
}

/** Hide the Next.js dev-only overlay so it cannot cover taps or buttons. */
export async function hideDevPortal(page: Page) {
  await page
    .addStyleTag({ content: 'nextjs-portal { display: none !important; }' })
    .catch(() => {
      /* production server has no dev portal */
    });
}

/** Navigate to a page, check the text direction and hide the dev overlay. */
export async function openPath(page: Page, path: string, dir: 'ltr' | 'rtl') {
  await page.goto(path);
  await expect(page.locator('html')).toHaveAttribute('dir', dir);
  await hideDevPortal(page);
}

export async function expectNoHorizontalOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    )
  ).toBe(0);
}

/** Move a range slider with the native setter so React sees the change. */
export async function setRange(page: Page, label: RegExp | string, value: number) {
  const input = page
    .locator('label')
    .filter({ hasText: label })
    .locator('input[type="range"]')
    .first();
  await expect(input).toBeVisible();
  await input.evaluate((el, next) => {
    const range = el as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    )!.set!;
    setter.call(range, String(next));
    range.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
}
