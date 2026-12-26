import { test, expect, type Page } from '@playwright/test';
import { LAB_SECTIONS } from '../lib/labs';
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

const GUIDE_LANGS: {
  lang: UiLang;
  dir: 'ltr' | 'rtl';
  header: string;
  tabGuide: string;
  tabExplain: string;
  observe: string;
}[] = [
  {
    lang: 'fr',
    dir: 'ltr',
    header: 'Guide étape par étape',
    tabGuide: 'Guide étape par étape',
    tabExplain: 'Ce qui se passe',
    observe: 'À observer :',
  },
  {
    lang: 'ar',
    dir: 'rtl',
    header: 'دليل التجربة خطوة بخطوة',
    tabGuide: 'دليل التجربة',
    tabExplain: 'ماذا يحدث في التجربة؟',
    observe: 'لاحظ:',
  },
];

const GUIDE_LABS = LAB_SECTIONS.flatMap((section) => section.labIds);
const GUIDE_THEMES: ('light' | 'dark')[] = ['light', 'dark'];

for (const config of GUIDE_LANGS) {
  for (const theme of GUIDE_THEMES) {
    test(`labs: step-by-step guide opens cleanly for all 26 labs (${config.lang}, ${theme}, 390px)`, async ({
      page,
    }) => {
      await seedApp(page, {
        lang: config.lang,
        profile: testProfile(),
        clearKeys: [LABS_KEY],
      });
      if (theme === 'dark') {
        await page.evaluate(() => localStorage.setItem('9rayti:theme', 'dark'));
        await page.reload();
      }

      for (const id of GUIDE_LABS) {
        await openPath(page, `/labs?tp=${id}`, config.dir);
        const header = page.getByRole('button', { name: config.header, exact: true });
        await expect(header).toBeVisible();
        await expect(header, `${id}: guide must start collapsed`).toHaveAttribute('aria-expanded', 'false');
        expect(
          await page.locator('[role="tabpanel"]').count(),
          `${id}: guide content visible while collapsed`
        ).toBe(0);

        await header.click();
        await expect(header).toHaveAttribute('aria-expanded', 'true');

        const panel = page.locator('[role="tabpanel"]');
        await expect(panel).toBeVisible();
        const guideTab = page.getByRole('tab', { name: config.tabGuide, exact: true });
        const explainTab = page.getByRole('tab', { name: config.tabExplain, exact: true });
        await expect(guideTab).toHaveAttribute('aria-selected', 'true');

        const steps = panel.locator('ol > li');
        const stepCount = await steps.count();
        expect(stepCount, `${id}: guide has too few steps`).toBeGreaterThanOrEqual(2);
        expect(stepCount, `${id}: guide has too many steps`).toBeLessThanOrEqual(4);
        for (let i = 0; i < stepCount; i++) {
          await expect(
            steps.nth(i).locator('[data-step-number]'),
            `${id}: step ${i + 1} badge`
          ).toHaveText(String(i + 1));
          await expect(steps.nth(i), `${id}: step ${i + 1} observe line`).toContainText(config.observe);
        }

        // The second tab shows the concept bullets.
        await explainTab.click();
        await expect(explainTab).toHaveAttribute('aria-selected', 'true');
        await expect(panel.locator('ul > li').first()).toBeVisible();
        await guideTab.click();
        await expect(guideTab).toHaveAttribute('aria-selected', 'true');

        await expectNoHorizontalOverflow(page);
      }
    });
  }
}

type ChartReport = {
  width: number;
  height: number;
  drawn: number;
  bad: string[];
};

/**
 * Inspect the lab chart SVG and count the visible drawn shapes that are not
 * axes. Axes, ticks, grids and arrowheads use currentColor; drawn content
 * uses an explicit colour or a gradient/pattern paint.
 */
async function inspectChart(page: Page): Promise<ChartReport> {
  const chart = page.locator('svg[role="img"]').first();
  await expect(chart).toBeVisible();
  return chart.evaluate((node) => {
    const svg = node as SVGSVGElement;
    const box = svg.getBoundingClientRect();
    const inDefs = new Set<Element>();
    svg.querySelectorAll('defs *').forEach((el) => inDefs.add(el));
    const shapes = Array.from(
      svg.querySelectorAll('path, circle, ellipse, rect, polygon, polyline, line')
    ).filter((el) => !inDefs.has(el));
    const numericAttrs = [
      'd',
      'points',
      'cx',
      'cy',
      'r',
      'rx',
      'ry',
      'x',
      'y',
      'x1',
      'y1',
      'x2',
      'y2',
      'width',
      'height',
    ];
    const describe = (el: Element) =>
      `${el.tagName.toLowerCase()} ${numericAttrs
        .map((a) => (el.hasAttribute(a) ? `${a}="${el.getAttribute(a)}"` : ''))
        .filter(Boolean)
        .join(' ')}`.trim();
    // Axes, ticks, grids and arrowheads use currentColor. Drawn content uses
    // an explicit colour or a gradient/pattern paint.
    const hasExplicitPaint = (el: Element) =>
      [el.getAttribute('fill'), el.getAttribute('stroke')].some((color) => {
        if (!color) return false;
        const value = color.trim().toLowerCase();
        return value !== '' && value !== 'none' && value !== 'currentcolor' && !value.startsWith('url(');
      });
    const bad: string[] = [];
    let drawn = 0;
    for (const el of shapes) {
      for (const attr of numericAttrs) {
        const value = el.getAttribute(attr);
        if (value && /(NaN|undefined|Infinity)/.test(value)) {
          bad.push(describe(el));
          break;
        }
      }
      if (!hasExplicitPaint(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 || rect.height > 0) drawn += 1;
    }
    return { width: box.width, height: box.height, drawn, bad };
  });
}

const VISUAL_LABS = LAB_SECTIONS.filter((section) => section.id === 'math' || section.id === 'svt').flatMap(
  (section) => section.labIds
);

for (const config of SECTION_LANGS) {
  for (const id of VISUAL_LABS) {
    test(`labs: ${id} chart draws real content, not only axes (${config.lang})`, async ({ page }) => {
      await seedApp(page, {
        lang: config.lang,
        profile: testProfile(),
        clearKeys: [LABS_KEY],
      });
      await openPath(page, `/labs?tp=${id}`, config.dir);

      const report = await inspectChart(page);
      expect(report.width, `${id}: chart has no width`).toBeGreaterThan(0);
      expect(report.height, `${id}: chart has no height`).toBeGreaterThan(0);
      expect(report.bad, `${id} (${config.lang}): invalid numbers in chart shapes`).toEqual([]);
      expect(report.drawn, `${id} (${config.lang}): chart has only axes`).toBeGreaterThan(0);
      await expectNoHorizontalOverflow(page);
    });
  }
}
