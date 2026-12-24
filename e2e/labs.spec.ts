import { test, expect } from '@playwright/test';
import {
  LABS_KEY,
  expectNoHorizontalOverflow,
  hideDevPortal,
  openPath,
  seedApp,
  setRange,
  testProfile,
  type UiLang,
} from './utils';

const LANGS: {
  lang: UiLang;
  dir: 'ltr' | 'rtl';
  headerZero: RegExp;
  headerOne: RegExp;
  headerTwo: RegExp;
  ohmTitle: string;
  ohmChart: RegExp;
  validated: string;
  tension: RegExp;
  projectileChart: RegExp;
  v0: RegExp;
}[] = [
  {
    lang: 'fr',
    dir: 'ltr',
    headerZero: /0\/26 TP validés/,
    headerOne: /1\/26 TP validés/,
    headerTwo: /2\/26 TP validés/,
    ohmTitle: "Loi d'Ohm",
    ohmChart: /Droite I = f\(U\)/,
    validated: 'TP VALIDÉ',
    tension: /Tension U/,
    projectileChart: /Trajectoire y\(x\)/,
    v0: /Vitesse initiale v₀/,
  },
  {
    lang: 'ar',
    dir: 'rtl',
    headerZero: /0\/26 تجارب مكتملة/,
    headerOne: /1\/26 تجارب مكتملة/,
    headerTwo: /2\/26 تجارب مكتملة/,
    ohmTitle: 'قانون أوم',
    ohmChart: /المستقيم I = f\(U\)/,
    validated: 'تم إتمام التجربة',
    tension: /التوتر U/,
    projectileChart: /المسار y\(x\)/,
    v0: /السرعة الابتدائية v₀/,
  },
];

for (const config of LANGS) {
  test(`labs: slider redraws the chart and TP progress persists (${config.lang}, 390px)`, async ({
    page,
  }) => {
    await seedApp(page, {
      lang: config.lang,
      profile: testProfile(),
      clearKeys: [LABS_KEY],
    });
    await openPath(page, '/labs?tp=tp_ohm', config.dir);
    expect(page.viewportSize()?.width).toBe(390);

    await expect(page.getByText(config.headerZero)).toBeVisible();
    await expect(page.getByRole('heading', { name: config.ohmTitle, exact: true })).toBeVisible();

    // Ohm: the chart marker moves and the current readout updates with U.
    const ohmChart = page.getByRole('img', { name: config.ohmChart });
    const marker = ohmChart.locator('circle').first();
    const markerBefore = await marker.getAttribute('cx');
    await expect(page.getByText('0.10 A').first()).toBeVisible();

    await setRange(page, config.tension, 12);
    await expect(page.getByText('0.20 A').first()).toBeVisible();
    await expect.poll(() => marker.getAttribute('cx')).not.toBe(markerBefore);
    await expect(page.getByText(config.validated).first()).toBeVisible();
    await expect(page.getByText(config.headerOne)).toBeVisible();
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

    // The validated TP survives a reload.
    await page.reload();
    await hideDevPortal(page);
    await expect(page.getByText(config.validated).first()).toBeVisible();
    await expect(page.getByText(config.headerOne)).toBeVisible();

    // Projectile: the trajectory path redraws when v0 changes.
    await openPath(page, '/labs?tp=tp_projectile', config.dir);
    const projectileChart = page.getByRole('img', { name: config.projectileChart });
    const trajectory = projectileChart.locator('path').first();
    const pathBefore = await trajectory.getAttribute('d');

    await setRange(page, config.v0, 20);
    await expect(page.getByText('40.4 m').first()).toBeVisible();
    await expect.poll(() => trajectory.getAttribute('d')).not.toBe(pathBefore);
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
      .toContain('tp_projectile');

    await page.reload();
    await hideDevPortal(page);
    await expect(page.getByText(config.validated).first()).toBeVisible();
    await expect(page.getByText(config.headerTwo)).toBeVisible();
    expect(
      await page.evaluate((key) => {
        try {
          return JSON.parse(localStorage.getItem(key) || '[]');
        } catch {
          return [];
        }
      }, LABS_KEY)
    ).toEqual(expect.arrayContaining(['tp_ohm', 'tp_projectile']));

    await expectNoHorizontalOverflow(page);
  });
}

const SECTION_LANGS: { lang: UiLang; dir: 'ltr' | 'rtl'; sectionPc: string; sectionMath: string; sectionSvt: string }[] = [
  { lang: 'fr', dir: 'ltr', sectionPc: 'Physique-Chimie', sectionMath: 'Mathématiques', sectionSvt: 'SVT' },
  { lang: 'ar', dir: 'rtl', sectionPc: 'الفيزياء والكيمياء', sectionMath: 'الرياضيات', sectionSvt: 'علوم الحياة والأرض' },
];

for (const config of SECTION_LANGS) {
  test(`labs: three subject sections render with counts (${config.lang})`, async ({ page }) => {
    await seedApp(page, {
      lang: config.lang,
      profile: testProfile(),
      clearKeys: [LABS_KEY],
    });
    await openPath(page, '/labs', config.dir);

    await expect(page.getByText(config.sectionPc).first()).toBeVisible();
    await expect(page.getByText(/\(14\)/).first()).toBeVisible();
    await expect(page.getByText(config.sectionMath).first()).toBeVisible();
    await expect(page.getByText(/\(7\)/).first()).toBeVisible();
    await expect(page.getByText(config.sectionSvt).first()).toBeVisible();
    await expect(page.getByText(/\(5\)/).first()).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test(`labs: ?tp= deep link opens the lab (${config.lang})`, async ({ page }) => {
    await seedApp(page, {
      lang: config.lang,
      profile: testProfile(),
      clearKeys: [LABS_KEY],
    });
    await openPath(page, '/labs?tp=tp_rc', config.dir);
    await expect(page.getByRole('heading', { name: config.lang === 'fr' ? "Circuit RC — Charge d'un condensateur" : "الدائرة RC — شحن مكثف", exact: true })).toBeVisible();
  });
}
