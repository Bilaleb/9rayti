import { test, expect } from '@playwright/test';
import {
  LABS_KEY,
  expectNoHorizontalOverflow,
  seedApp,
  setRange,
  testProfile,
  waitForPrefetches,
  type UiLang,
} from './utils';

const LANGS: {
  lang: UiLang;
  dir: 'ltr' | 'rtl';
  ohmTab: RegExp;
  ohmTitle: string;
  tension: RegExp;
  validated: string;
  moreTab: string;
  chrono: string;
  play: string;
  feedback: RegExp;
}[] = [
  {
    lang: 'fr',
    dir: 'ltr',
    ohmTab: /Loi d'Ohm/,
    ohmTitle: "Loi d'Ohm",
    tension: /Tension U/,
    validated: 'TP VALIDÉ',
    moreTab: 'Plus',
    chrono: 'Chrono',
    play: 'Jouer',
    feedback: /Correct|Faux/,
  },
  {
    lang: 'ar',
    dir: 'rtl',
    ohmTab: /قانون أوم/,
    ohmTitle: 'قانون أوم',
    tension: /التوتر U/,
    validated: 'تم إتمام التجربة',
    moreTab: 'المزيد',
    chrono: 'تحدي الوقت',
    play: 'العب',
    feedback: /صحيح|خطأ/,
  },
];

for (const config of LANGS) {
  test(`offline: labs and arena work after one visit, with RSC navigation (${config.lang}, 390px)`, async ({
    page,
    context,
  }) => {
    const failedRequests: string[] = [];
    const consoleProblems: string[] = [];
    const rscResponses: { path: string; status: number }[] = [];

    page.on('requestfailed', (request) => {
      failedRequests.push(
        `${request.resourceType()} ${request.url()} (${request.failure()?.errorText ?? 'failed'})`
      );
    });
    page.on('pageerror', (error) => {
      consoleProblems.push(`pageerror: ${error.message}`);
    });
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        consoleProblems.push(`console.${message.type()}: ${message.text()}`);
      }
      if (/hydrat/i.test(message.text())) {
        consoleProblems.push(`hydration mismatch: ${message.text()}`);
      }
    });
    page.on('response', (response) => {
      const request = response.request();
      const path = new URL(response.url()).pathname;
      if (request.headers()['rsc'] === '1') {
        rscResponses.push({ path, status: response.status() });
      }
      if (response.status() >= 400) {
        failedRequests.push(`HTTP ${response.status()} ${response.url()}`);
      }
    });

    // One online visit to the app installs and controls the service worker,
    // which precaches /labs, /arena and their assets.
    await seedApp(page, {
      lang: config.lang,
      profile: testProfile({ arabicOption: config.lang === 'ar' }),
      clearKeys: [LABS_KEY],
    });
    const controlled = await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        await new Promise<void>((resolve) => {
          navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), {
            once: true,
          });
        });
      }
      return Boolean(navigator.serviceWorker.controller);
    });
    expect(controlled).toBe(true);

    // Reset the collectors after the online visit, then cut the network.
    failedRequests.length = 0;
    consoleProblems.length = 0;
    rscResponses.length = 0;
    // Deterministically wait for the in-flight Next.js RSC and link
    // prefetch responses so the offline switch does not abort them
    // (aborted prefetches count as failed requests).
    await waitForPrefetches(page);
    await context.setOffline(true);

    // Hard navigation to /labs must come from the service worker cache.
    await page.goto('/labs');
    await expect(page.locator('html')).toHaveAttribute('dir', config.dir);
    await expect(page.locator('.offline-banner')).toBeVisible();
    await page.getByRole('button', { name: config.ohmTab }).click();
    await expect(
      page.getByRole('heading', { name: config.ohmTitle, exact: true })
    ).toBeVisible();

    await setRange(page, config.tension, 12);
    await expect(page.getByText('0.20 A').first()).toBeVisible();
    await expect(page.getByText(config.validated).first()).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate((key) => {
          try {
            return JSON.parse(localStorage.getItem(key) || '[]');
          } catch {
            return [];
          }
        }, LABS_KEY)
      )
      .toContain('tp_ohm');
    await expectNoHorizontalOverflow(page);

    // Client-side RSC navigation offline: /labs -> /more -> /arena.
    await page.getByRole('tab', { name: config.moreTab, exact: true }).click();
    await expect
      .poll(() => new URL(page.url()).pathname, { timeout: 10_000 })
      .toBe('/more');
    await page.locator('a[href="/arena"]').first().click();
    await expect
      .poll(() => new URL(page.url()).pathname, { timeout: 10_000 })
      .toBe('/arena');
    expect(
      rscResponses.some((entry) => entry.path === '/arena' && entry.status === 200),
      `expected a successful RSC response for /arena, got: ${JSON.stringify(rscResponses)}`
    ).toBe(true);

    // /arena must also work after a full offline reload, then play a round.
    await expect(
      page.locator('section.card').filter({
        has: page.getByRole('heading', { name: config.chrono, exact: true }),
      })
    ).toBeVisible();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('dir', config.dir);
    await expect(page.locator('.offline-banner')).toBeVisible();

    const chronoCard = page.locator('section.card').filter({
      has: page.getByRole('heading', { name: config.chrono, exact: true }),
    });
    await chronoCard.getByRole('button', { name: config.play, exact: true }).click();
    await expect(page.locator('article.card')).toBeVisible();
    const options = page.locator('article.card button');
    await expect(options).toHaveCount(4);
    await options.first().click();
    await expect(page.locator('article.card')).toContainText(config.feedback, {
      timeout: 1500,
    });
    await expectNoHorizontalOverflow(page);

    expect(failedRequests, 'failed or error requests while offline').toEqual([]);
    expect(consoleProblems, 'console errors/warnings while offline').toEqual([]);
  });
}
