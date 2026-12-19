import { test, expect, type Page } from '@playwright/test';

const STATE_KEY = '9rayti:state:v1';
const SRS_KEY = '9rayti:flashcards:v1';
const LESSON = 'histgeo-1bac-monde';

// Answers for the five cards of this lesson. The test reads the question on
// screen, so it does not depend on the shuffled session order.
const ANSWERS: Record<string, string> = {
  'معاهدة فرساي': '1919',
  'الأزمة الاقتصادية 1929': 'انهيار بورصة نيويورك',
  'بدأت الحرب العالمية الثانية': 'بولندا',
  'الأمم المتحدة تأسست': '1945',
  'النازية نظام': 'شمولي',
};

async function openLessonCards(page: Page, mode: 'choice' | 'flip') {
  await page.addInitScript(
    ({ stateKey, srsKey }: { stateKey: string; srsKey: string }) => {
      localStorage.setItem(
        stateKey,
        JSON.stringify({
          profile: {
            level: '1bac',
            track: 'sciExp',
            name: 'Test',
            onboarded: true,
          },
          lang: 'ar',
          streakCount: 1,
          lastVisit: null,
          lastLessonDate: null,
          completed: [],
          quiz: {},
          exams: {},
          soundOn: true,
        })
      );
      // All five cards start due.
      localStorage.removeItem(srsKey);
    },
    { stateKey: STATE_KEY, srsKey: SRS_KEY }
  );

  await page.goto(`/flashcards?lesson=${LESSON}`);
  await expect(page.locator('main .card')).toBeVisible();

  // Next.js dev tools puts a portal button over the page in dev mode.
  await page.addStyleTag({
    content: 'nextjs-portal { display: none !important; }',
  });

  if (mode === 'choice') {
    await page.getByRole('button', { name: 'اختيار متعدد' }).click();
    await expect(page.locator('main .card button').filter({ hasText: /^A/ })).toBeVisible();
  } else {
    await expect(page.getByRole('button', { name: 'عرض الجواب' })).toBeVisible();
  }
}

async function getQuestion(page: Page): Promise<string> {
  return (await page.locator('main .card .prose-lesson').first().textContent())?.trim() ?? '';
}

async function getOptions(page: Page) {
  return page.locator('main .card button').evaluateAll((buttons) =>
    buttons
      .map((button, index) => ({
        index,
        text: (button.textContent ?? '').replace(/\s+/g, ' ').trim(),
      }))
      .filter((item) => /^[A-D]/.test(item.text))
      .map((item) => ({ ...item, option: item.text.replace(/^[A-D]\s*/, '') }))
  );
}

async function chooseOption(page: Page, optionIndex: number) {
  const options = await getOptions(page);
  const target = options[optionIndex];
  if (!target) throw new Error(`No option at index ${optionIndex}`);
  await page.locator('main .card button').nth(target.index).click();
}

for (const outcome of ['correct', 'wrong'] as const) {
  test(`last due QCM card keeps ${outcome} feedback and خلاصة visible until Next`, async ({
    page,
  }) => {
    await openLessonCards(page, 'choice');

    for (let step = 1; step <= 5; step++) {
      await expect(page.locator('main .card')).toContainText(`${step} / 5`);

      const question = await getQuestion(page);
      const answer = Object.entries(ANSWERS).find(([key]) => question.includes(key))?.[1];
      expect(answer, `known answer for: ${question}`).toBeTruthy();

      const options = await getOptions(page);
      expect(options).toHaveLength(4);

      const correctIndex = options.findIndex((item) => item.option === answer);
      expect(correctIndex, `correct option present for: ${question}`).toBeGreaterThanOrEqual(0);

      const pickedIndex =
        outcome === 'correct' || step < 5
          ? correctIndex
          : options.findIndex((item) => item.option !== answer);
      await chooseOption(page, pickedIndex);

      if (step < 5) {
        await expect(page.locator('main .card')).toContainText('التالي');
        await page.getByRole('button', { name: 'التالي' }).click();
        continue;
      }

      // Last due card: feedback and خلاصة must stay on screen, not disappear
      // behind the "all done" screen.
      const card = page.locator('main .card');
      if (outcome === 'correct') {
        await expect(card).toContainText('صحيح!');
        await expect(card).not.toContainText('خطأ');
      } else {
        await expect(card).toContainText('خطأ');
        await expect(card).toContainText('الجواب الصحيح');
        await expect(card).toContainText(answer as string);
      }
      await expect(card.getByText('خلاصة', { exact: true })).toBeVisible();
      await expect(card.locator('.bg-amber-50')).toBeVisible();
      await expect(card.locator('.bg-amber-50')).not.toBeEmpty();
      await expect(page.locator('main')).not.toContainText('كل شيء محدّث');

      // Re-check after a short wait so transient feedback cannot pass.
      await page.waitForTimeout(500);
      await expect(card).toContainText(outcome === 'correct' ? 'صحيح!' : 'خطأ');
      await expect(card.getByText('خلاصة', { exact: true })).toBeVisible();
      await expect(page.locator('main')).not.toContainText('كل شيء محدّث');

      await page.getByRole('button', { name: 'التالي' }).click();
      await expect(page.locator('main')).toContainText('كل شيء محدّث');
    }
  });
}

test('last due flip card keeps answer visible until rating, then shows all done', async ({
  page,
}) => {
  await openLessonCards(page, 'flip');

  for (let step = 1; step <= 5; step++) {
    await expect(page.locator('main .card')).toContainText(`${step} / 5`);

    const question = await getQuestion(page);
    const answer = Object.entries(ANSWERS).find(([key]) => question.includes(key))?.[1];
    expect(answer, `known answer for: ${question}`).toBeTruthy();

    await page.getByRole('button', { name: 'عرض الجواب' }).click();

    const card = page.locator('main .card');
    await expect(card).toContainText('الظهر');
    await expect(card.locator('.bg-emerald-50')).toContainText(answer as string);
    await expect(card.getByText('خلاصة', { exact: true })).toBeVisible();
    await expect(card.locator('.bg-amber-50')).not.toBeEmpty();
    await expect(page.getByRole('button', { name: 'أعد المراجعة 1ي' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'جيد 3ي' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'سهل 7ي' })).toBeVisible();

    if (step < 5) {
      await page.getByRole('button', { name: 'جيد 3ي' }).click();
      continue;
    }

    // Last due card: the revealed answer must stay on screen until rating.
    await expect(page.locator('main')).not.toContainText('كل شيء محدّث');
    await page.waitForTimeout(500);
    await expect(card.locator('.bg-emerald-50')).toContainText(answer as string);
    await expect(card.getByText('خلاصة', { exact: true })).toBeVisible();
    await expect(page.locator('main')).not.toContainText('كل شيء محدّث');

    await page.getByRole('button', { name: 'جيد 3ي' }).click();
    await expect(page.locator('main')).toContainText('كل شيء محدّث');
    if (step === 5) {
      // Last due card: all three rating buttons must be present.
      await expect(page.getByRole('button', { name: 'أعد المراجعة 1ي' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'جيد 3ي' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'سهل 7ي' })).toBeVisible();

      // Again button.
      await page.getByRole('button', { name: 'أعد المراجعة 1ي' }).click();
      await expect(page.locator('main')).not.toContainText('كل شيء محدّث');
      await page.waitForTimeout(500);
      await expect(page.locator('main')).toContainText('كل شيء محدّث');

      // Easy button.
      await page.getByRole('button', { name: 'سهل 7ي' }).click();
      await expect(page.locator('main')).not.toContainText('كل شيء محدّث');
      await page.waitForTimeout(500);
      await expect(page.locator('main')).toContainText('كل شيء محدّث');
    }
  }
});
