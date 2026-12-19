import { test, expect, type Locator, type Page } from '@playwright/test';

const STATE_KEY = '9rayti:state:v1';

// Labels match the rendered LiquidGlassToggle tabs in each language.
// Routes are the app's real destinations: /ai redirects to /chat,
// and the "Bac blanc" page lives at /exam.
const TABS = [
  { label: { fr: 'Accueil', ar: 'الرئيسية' }, route: '/' },
  { label: { fr: '9ray AI', ar: '9ray AI' }, route: '/chat' },
  { label: { fr: 'Leçons', ar: 'الدروس' }, route: '/lessons' },
  { label: { fr: 'Bac blanc', ar: 'امتحان تجريبي' }, route: '/exam' },
  { label: { fr: 'Plus', ar: 'المزيد' }, route: '/more' },
];

async function openApp(page: Page, dir: 'ltr' | 'rtl') {
  const lang = dir === 'rtl' ? 'ar' : 'fr';

  // Seed the app language and a completed profile before mount.
  // The completed profile stops the onboarding overlay from covering the tabs.
  await page.addInitScript(
    ({ key, lang }: { key: string; lang: string }) => {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            lang,
            profile: {
              level: '2bac',
              track: 'pc',
              name: 'Test',
              onboarded: true,
            },
          })
        );
      } catch {
        /* ignore */
      }
    },
    { key: STATE_KEY, lang }
  );

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('dir', dir);

  // Next.js dev tools puts a portal button over the leftmost tab in dev mode.
  // Hide it so it cannot cover taps or drags when using the dev server.
  await page.addStyleTag({
    content: 'nextjs-portal { display: none !important; }',
  });
}

async function expectIndicatorOnTab(page: Page, tab: Locator) {
  await expect
    .poll(async () => {
      const indicator = await page.locator('.indicator').boundingBox();
      const target = await tab.boundingBox();
      if (!indicator || !target) return false;
      return (
        Math.abs(indicator.x - target.x) <= 2 &&
        Math.abs(indicator.width - target.width) <= 2
      );
    })
    .toBe(true);
}

for (const dir of ['ltr', 'rtl'] as const) {
  test(`taps tabs in ${dir.toUpperCase()} and routes each tab to its page`, async ({ page }) => {
    await openApp(page, dir);
    const lang = dir === 'rtl' ? 'ar' : 'fr';

    for (const { label, route } of TABS) {
      const tab = page.getByRole('tab', { name: label[lang], exact: true });
      await tab.click();
      await expect
        .poll(() => new URL(page.url()).pathname, { timeout: 20_000 })
        .toBe(route);
      await expect(tab).toHaveAttribute('aria-selected', 'true');
    }
  });

  test(`drags from tab 1 to tab 2 in ${dir.toUpperCase()} and routes to /chat`, async ({
    page,
  }) => {
    await openApp(page, dir);

    const tabs = page.getByRole('tab');
    await expect(tabs.first()).toBeVisible();
    await expect(page.locator('.indicator')).toHaveAttribute('style', /translateX/);

    const from = await tabs.nth(0).boundingBox();
    const to = await tabs.nth(1).boundingBox();
    if (!from || !to) throw new Error('Could not measure tabs');

    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 10 });
    await page.mouse.up();

    await expect
      .poll(() => new URL(page.url()).pathname, { timeout: 20_000 })
      .toBe('/chat');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');

    // The indicator must settle on the target tab in both LTR and RTL.
    await expectIndicatorOnTab(page, tabs.nth(1));
  });
}

test('tabs still route from a page outside the tab routes', async ({ page }) => {
  await openApp(page, 'ltr');
  await page.goto('/stats');
  await expect(page.getByRole('tab', { name: 'Accueil', exact: true })).toHaveAttribute(
    'aria-selected',
    'true'
  );

  // /stats maps to the home index but is not the home route.
  // Tapping Accueil must still go to /.
  await page.getByRole('tab', { name: 'Accueil', exact: true }).click();
  await expect
    .poll(() => new URL(page.url()).pathname, { timeout: 20_000 })
    .toBe('/');
});

test('switches from French to Arabic at runtime and updates labels and pill', async ({
  page,
}) => {
  await openApp(page, 'ltr');

  const homeFr = page.getByRole('tab', { name: 'Accueil', exact: true });
  await expect(homeFr).toHaveAttribute('aria-selected', 'true');
  await expectIndicatorOnTab(page, homeFr);

  // Switch the app language from the header selector.
  await page.locator('header select').selectOption('ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');

  // French labels must be replaced by the Arabic ones.
  await expect(page.getByRole('tab', { name: 'Accueil', exact: true })).toHaveCount(0);
  for (const label of ['الرئيسية', '9ray AI', 'الدروس', 'امتحان تجريبي', 'المزيد']) {
    await expect(page.getByRole('tab', { name: label, exact: true })).toBeVisible();
  }

  // The active pill must follow the active tab after the RTL flip.
  const homeAr = page.getByRole('tab', { name: 'الرئيسية', exact: true });
  await expect(homeAr).toHaveAttribute('aria-selected', 'true');
  await expectIndicatorOnTab(page, homeAr);

  // Opening 9ray AI must still work after switching language at runtime.
  const aiAr = page.getByRole('tab', { name: '9ray AI', exact: true });
  await aiAr.click();
  await expect
    .poll(() => new URL(page.url()).pathname, { timeout: 20_000 })
    .toBe('/chat');
  await expect(aiAr).toHaveAttribute('aria-selected', 'true');
  await expectIndicatorOnTab(page, aiAr);
});
