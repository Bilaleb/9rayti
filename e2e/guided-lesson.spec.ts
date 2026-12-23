import { test, expect } from '@playwright/test';
import {
  GUIDED_KEY,
  expectNoHorizontalOverflow,
  hideDevPortal,
  openPath,
  seedApp,
  testProfile,
  type UiLang,
} from './utils';

const LESSON_SLUG = 'pc-ondes';

const LANGS: {
  lang: UiLang;
  dir: 'ltr' | 'rtl';
  guidedTitle: string;
  step: (i: number) => RegExp;
  understood: string;
  locked: string;
  doneTitle: string;
  master: string;
  mastered: string;
  fullView: string;
}[] = [
  {
    lang: 'fr',
    dir: 'ltr',
    guidedTitle: 'Mode guidé',
    step: (i) => new RegExp(`Étape ${i} / \\d+ — \\d+%`),
    understood: 'Compris',
    locked: "Termine l'étape précédente pour continuer.",
    doneTitle: 'Chapitre terminé 🎉',
    master: 'Marquer le chapitre comme maîtrisé',
    mastered: 'Chapitre maîtrisé ✓',
    fullView: 'Lecture complète',
  },
  {
    lang: 'ar',
    dir: 'rtl',
    guidedTitle: 'الوضع الموجه',
    step: (i) => new RegExp(`الخطوة ${i} من \\d+ — \\d+%`),
    understood: 'فهمت',
    locked: 'أكمل الخطوة السابقة للمتابعة.',
    doneTitle: 'أتممت الدرس 🎉',
    master: 'تحديد الدرس كمتقن',
    mastered: 'الدرس متقن ✓',
    fullView: 'قراءة كاملة',
  },
];

for (const config of LANGS) {
  test(`guided lesson: steps unlock, persist and finish (${config.lang}, 390px)`, async ({
    page,
  }) => {
    await seedApp(page, {
      lang: config.lang,
      profile: testProfile(),
      clearKeys: [GUIDED_KEY],
    });
    await openPath(page, `/lessons/${LESSON_SLUG}`, config.dir);
    expect(page.viewportSize()?.width).toBe(390);

    // The title and progress bar are at the top of the lesson.
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    const titleBox = await title.boundingBox();
    expect(titleBox?.y ?? 999).toBeLessThan(400);

    const section = page.locator(`section[aria-label="${config.guidedTitle}"]`);
    await expect(section).toBeVisible();
    await expect(section).toContainText(config.step(1));
    await expect(section.locator('article[aria-disabled="true"]').first()).toBeVisible();
    await expect(section).toContainText(config.locked);

    // Step 1 is the only open step and can be marked as understood.
    const understood = () =>
      section.getByRole('button', { name: config.understood, exact: true });
    await expect(understood()).toHaveCount(1);
    await understood().click();

    await expect(section).toContainText(config.step(2));
    await expect
      .poll(() =>
        page.evaluate(
          ({ key, slug }) => {
            try {
              return JSON.parse(localStorage.getItem(key) || '{}')[slug] ?? [];
            } catch {
              return [];
            }
          },
          { key: GUIDED_KEY, slug: LESSON_SLUG }
        )
      )
      .toEqual([0]);

    // Completed steps stay done after a reload.
    await page.reload();
    await hideDevPortal(page);
    await expect(page.locator(`section[aria-label="${config.guidedTitle}"]`)).toBeVisible();
    await expect(section).toContainText(config.step(2));
    await expect(understood()).toHaveCount(1);

    // Finish the remaining steps.
    for (let guard = 0; guard < 8; guard++) {
      if ((await understood().count()) === 0) break;
      await understood().click();
      await page.waitForTimeout(150);
    }
    await expect(section).toContainText(config.doneTitle);
    await expect(page.getByText(config.master, { exact: true })).toBeVisible();
    await page.getByText(config.master, { exact: true }).click();
    await expect(section).toContainText(config.mastered);

    // Switching to full reading hides guided mode; guided mode brings it back.
    await page
      .getByRole('button', { name: config.fullView, exact: true })
      .first()
      .click();
    await expect(page.locator(`section[aria-label="${config.guidedTitle}"]`)).toHaveCount(0);
    await expect(title).toBeVisible();
    await page
      .getByRole('button', { name: config.guidedTitle, exact: true })
      .first()
      .click();
    await expect(page.locator(`section[aria-label="${config.guidedTitle}"]`)).toBeVisible();
    await expect(section).toContainText(config.doneTitle);

    await expectNoHorizontalOverflow(page);
  });
}
