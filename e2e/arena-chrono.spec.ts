import { test, expect } from '@playwright/test';
import { buildArenaQuestions } from '../lib/arena';
import {
  expectNoHorizontalOverflow,
  openPath,
  seedApp,
  testProfile,
  type UiLang,
} from './utils';

const FIXED_NOW = 1700000000000;

const LANGS: {
  lang: UiLang;
  dir: 'ltr' | 'rtl';
  arabicOption: boolean;
  chrono: string;
  play: string;
  correct: string;
  score: string;
  question: (n: number) => string;
}[] = [
  {
    lang: 'fr',
    dir: 'ltr',
    arabicOption: false,
    chrono: 'Chrono',
    play: 'Jouer',
    correct: 'Correct',
    score: 'Score',
    question: (n) => `Question ${n}`,
  },
  {
    lang: 'ar',
    dir: 'rtl',
    arabicOption: true,
    chrono: 'تحدي الوقت',
    play: 'العب',
    correct: 'صحيح',
    score: 'النقاط',
    question: (n) => `السؤال ${n}`,
  },
];

for (const config of LANGS) {
  test(`arena: chrono timer counts down and streak multiplier grows (${config.lang}, 390px)`, async ({
    page,
  }) => {
    const profile = testProfile({ arabicOption: config.arabicOption });
    const deck = buildArenaQuestions('chrono', profile, config.lang, String(FIXED_NOW));
    expect(deck.length).toBeGreaterThan(3);

    await seedApp(page, { lang: config.lang, profile });
    await openPath(page, '/arena', config.dir);
    expect(page.viewportSize()?.width).toBe(390);

    const chronoCard = page.locator('section.card').filter({
      has: page.getByRole('heading', { name: config.chrono, exact: true }),
    });
    await expect(chronoCard).toBeVisible();

    // Freeze Date.now only while the game starts so the deck seed is known.
    await page.evaluate((now) => {
      const win = window as unknown as { __realDateNow?: () => number };
      win.__realDateNow = Date.now;
      Date.now = () => now;
    }, FIXED_NOW);
    await chronoCard.getByRole('button', { name: config.play, exact: true }).click();
    await page.evaluate(() => {
      const win = window as unknown as { __realDateNow?: () => number };
      if (win.__realDateNow) Date.now = win.__realDateNow;
    });

    await expect(page.locator('article.card')).toBeVisible();
    await expect(page.getByText(config.question(1), { exact: true }).first()).toBeVisible();
    await expect(page.locator('article.card div[dir]').first()).toHaveAttribute(
      'dir',
      config.dir
    );

    // Timer starts near 60 s and goes down.
    const timer = page.locator('span[dir="ltr"]').filter({ hasText: /^\d+s$/ }).first();
    await expect(timer).toBeVisible();
    const readTimer = async () =>
      Number((await timer.innerText()).replace(/[^\d]/g, ''));
    const firstTime = await readTimer();
    expect(firstTime).toBeLessThanOrEqual(60);
    expect(firstTime).toBeGreaterThanOrEqual(55);
    await page.waitForTimeout(2300);
    const secondTime = await readTimer();
    expect(secondTime).toBeLessThan(firstTime);
    expect(secondTime).toBeGreaterThan(0);

    // Three correct answers: 10 + 10 + 20 = 40 points, streak 3, x2.
    for (let i = 0; i < 3; i++) {
      const question = deck[i];
      const options = page.locator('article.card button');
      await expect(options).toHaveCount(4);
      await options.nth(question.correctIndex).click();

      await expect(page.locator('article.card')).toContainText(config.correct, {
        timeout: 1100,
      });
      const expectedScore = i === 0 ? 10 : i === 1 ? 20 : 40;
      const multiplier = i === 2 ? 2 : 1;
      await expect(
        page
          .locator('p')
          .filter({ hasText: new RegExp(`${config.score}:\\s*${expectedScore}(?!\\d)`) })
          .first()
      ).toBeVisible();
      await expect(
        page
          .locator('p')
          .filter({ hasText: new RegExp(`x${multiplier}\\s*·\\s*${i + 1}`) })
          .first()
      ).toBeVisible();

      if (i < 2) {
        await expect(
          page.getByText(config.question(i + 2), { exact: true }).first()
        ).toBeVisible({ timeout: 6000 });
        await expect(page.locator('article.card')).not.toContainText(config.correct);
      }
    }

    await expectNoHorizontalOverflow(page);
  });
}
