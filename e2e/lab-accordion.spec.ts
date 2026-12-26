import { test, expect, type Page } from '@playwright/test';
import { LAB_SECTIONS } from '../lib/labs';
import {
  LABS_KEY,
  expectNoHorizontalOverflow,
  openPath,
  seedApp,
  testProfile,
} from './utils';

const LABS: string[] = LAB_SECTIONS.flatMap((section) => section.labIds);

const LANGS: { lang: 'fr' | 'ar'; dir: 'ltr' | 'rtl'; title: string }[] = [
  { lang: 'fr', dir: 'ltr', title: 'Guide étape par étape' },
  { lang: 'ar', dir: 'rtl', title: 'دليل التجربة خطوة بخطوة' },
];

const THEMES: ('light' | 'dark')[] = ['light', 'dark'];

function parseRgb(value: string): [number, number, number] | null {
  const match = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(value);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function channelLuminance(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function contrastRatio(
  first: [number, number, number],
  second: [number, number, number]
): number {
  const l1 = 0.2126 * channelLuminance(first[0]) + 0.7152 * channelLuminance(first[1]) + 0.0722 * channelLuminance(first[2]);
  const l2 = 0.2126 * channelLuminance(second[0]) + 0.7152 * channelLuminance(second[1]) + 0.0722 * channelLuminance(second[2]);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

async function getAccordionColors(page: Page): Promise<{ fg: string; bg: string } | null> {
  return await page.evaluate(() => {
    const btn = document.querySelector('button[aria-controls^="lab-explanation-"]');
    if (!btn) return null;
    const span = btn.querySelector('span');
    if (!span) return null;
    return {
      fg: getComputedStyle(span).color,
      bg: getComputedStyle(btn.parentElement as HTMLElement).backgroundColor,
    };
  });
}

for (const cfg of LANGS) {
  for (const theme of THEMES) {
    test(`labs: explanation accordion (${cfg.lang}, ${theme}, 390px)`, async ({ page }) => {
      await seedApp(page, {
        lang: cfg.lang,
        profile: testProfile(),
        clearKeys: [LABS_KEY],
      });
      if (theme === 'dark') {
        await page.evaluate(() => localStorage.setItem('9rayti:theme', 'dark'));
        await page.reload();
      }
      await openPath(page, `/labs?tp=${LABS[0]}`, cfg.dir);

      for (const id of LABS) {
        await openPath(page, `/labs?tp=${id}`, cfg.dir);
        const btn = page.getByRole('button', { name: cfg.title }).first();
        await expect(btn).toBeVisible();
        await expect(btn).toHaveAttribute('aria-expanded', 'false');

        const box = await btn.boundingBox();
        expect(box, `${id}: accordion button has no box`).not.toBeNull();
        expect(box!.height, `${id}: tap target must be >= 44px`).toBeGreaterThanOrEqual(43.5);

        // Collapsed: no tab panel content.
        expect(await page.locator('[role="tabpanel"] li').count(), `${id}: content visible while collapsed`).toBe(0);

        // Expand.
        await btn.click();
        await expect(btn).toHaveAttribute('aria-expanded', 'true');
        const items = await page.locator('[role="tabpanel"] li').count();
        expect(items, `${id}: no steps after expand`).toBeGreaterThan(0);
        for (let i = 0; i < items; i++) {
          const text = (await page.locator('[role="tabpanel"] li').nth(i).textContent()) ?? '';
          expect(text.trim(), `${id}: empty bullet ${i}`).not.toBe('');
        }

        // No horizontal overflow.
        await expectNoHorizontalOverflow(page);

        // No clipping: the accordion card stays inside the 390px viewport.
        const cardBox = await page.evaluate(() => {
          const btn = document.querySelector('button[aria-controls^="lab-explanation-"]');
          if (!btn || !btn.parentElement) return null;
          const rect = btn.parentElement.getBoundingClientRect();
          return { x: rect.x, right: rect.right };
        });
        expect(cardBox, `${id}: accordion card has no box`).not.toBeNull();
        expect(cardBox!.x, `${id}: card clipped on the left`).toBeGreaterThanOrEqual(0);
        expect(
          cardBox!.right,
          `${id}: card clipped on the right`
        ).toBeLessThanOrEqual(390);

        if (theme === 'dark') {
          const colors = await getAccordionColors(page);
          expect(colors, `${id}: could not read accordion colors`).not.toBeNull();
          const fg = parseRgb(colors!.fg);
          const bg = parseRgb(colors!.bg);
          expect(fg, `${id}: could not parse text color`).not.toBeNull();
          expect(bg, `${id}: could not parse background color`).not.toBeNull();
          const ratio = contrastRatio(fg!, bg!);
          expect(ratio, `${id}: text/background contrast ratio ${ratio}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    });
  }
}
