import { test, expect, type Page } from "@playwright/test";
import { LAB_SECTIONS } from "../lib/labs";
import {
  LABS_KEY,
  expectNoHorizontalOverflow,
  openPath,
  seedApp,
  testProfile,
} from "./utils";

// This file runs with prefers-reduced-motion: reduce, so labs must start
// paused and only move when the user presses the play button.
test.use({ reducedMotion: "reduce" });

const LABS: string[] = LAB_SECTIONS.flatMap((section) => section.labIds);

const LANGS: {
  lang: "fr" | "ar";
  dir: "ltr" | "rtl";
  play: string;
  pause: string;
  reset: string;
}[] = [
  { lang: "fr", dir: "ltr", play: "Lecture", pause: "Pause", reset: "Réinitialiser la simulation" },
  { lang: "ar", dir: "rtl", play: "تشغيل", pause: "إيقاف مؤقت", reset: "إعادة ضبط المحاكاة" },
];

async function badgeText(page: Page): Promise<string | null> {
  const badge = page.locator("span").filter({ hasText: /^t = / }).first();
  return (await badge.textContent())?.trim() ?? null;
}

for (const cfg of LANGS) {
  test(`labs: reduced motion — no auto-play, play/reset work, no overflow (${cfg.lang}, 390px)`, async ({ page }) => {
    for (const id of LABS) {
      await seedApp(page, {
        lang: cfg.lang,
        profile: testProfile(),
        clearKeys: [LABS_KEY],
      });
      await openPath(page, `/labs?tp=${id}`, cfg.dir);
      await expect(page.locator('svg[role="img"]').first()).toBeVisible();

      const playBtn = page.getByRole("button", { name: cfg.play, exact: true });
      const pauseBtn = page.getByRole("button", { name: cfg.pause, exact: true });
      const resetBtn = page.getByRole("button", { name: cfg.reset, exact: true });

      // With reduced motion the sim starts paused: play is offered, pause is not.
      await expect(playBtn).toBeVisible();
      await expect(pauseBtn).toHaveCount(0);
      await expect(resetBtn).toBeVisible();

      // The elapsed-time badge starts at 0.0 s.
      const badge = page.locator("span").filter({ hasText: /^t = / });
      await expect(badge).toHaveText("t = 0.0 s");

      // Nothing overflows at 390px.
      await expectNoHorizontalOverflow(page);

      // Play moves the chart and the clock.
      const svg = page.locator('svg[role="img"]').first();
      const before = await svg.innerHTML();
      await playBtn.click();
      await expect(pauseBtn).toBeVisible();
      await page.waitForTimeout(900);
      const badgeAfterPlay = await badgeText(page);
      expect(badgeAfterPlay, `${id}: clock did not advance after Play`).not.toBeNull();
      expect(badgeAfterPlay!, `${id}: clock did not advance after Play`).toMatch(/^t = \d+\.\d s$/);
      expect(parseFloat(badgeAfterPlay!.replace("t = ", "")), `${id}: clock stuck at 0 after Play`).toBeGreaterThan(0.1);
      const afterPlay = await svg.innerHTML();
      expect(afterPlay, `${id}: SVG did not change after Play`).not.toBe(before);

      // Pause freezes the motion.
      await pauseBtn.click();
      await page.waitForTimeout(300);
      const afterPause1 = await svg.innerHTML();
      await page.waitForTimeout(400);
      const afterPause2 = await svg.innerHTML();
      expect(afterPause2, `${id}: SVG kept changing after Pause`).toBe(afterPause1);

      // Reset returns the clock to 0.0 s.
      await resetBtn.click();
      await page.waitForTimeout(250);
      expect(await badgeText(page), `${id}: reset badge` ).toBe("t = 0.0 s");

      // Play still works after a reset.
      await playBtn.click();
      await page.waitForTimeout(900);
      const badgeAfterReset = await badgeText(page);
      expect(badgeAfterReset, `${id}: clock did not advance after Play following Reset`).not.toBeNull();
      expect(badgeAfterReset!, `${id}: clock did not advance after Play following Reset`).toMatch(/^t = \d+\.\d s$/);
      expect(parseFloat(badgeAfterReset!.replace("t = ", "")), `${id}: clock stuck after reset+Play`).toBeGreaterThan(0.1);

      // No horizontal overflow on the lab page.
      await expectNoHorizontalOverflow(page);
    }
  });
}
