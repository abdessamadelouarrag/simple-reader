import { test, expect } from "@playwright/test";
import {
  slides,
  pastaQuestions,
  steakQuestions,
  sorting,
  situations,
} from "../assets/lesson-data.js";

const frameFor = (page) => page.frameLocator(".slide.active iframe");
async function goToSlide(page, number) {
  await page.evaluate((n) => window.goToSlide(n - 1), number);
  await expect(frameFor(page).locator("#lesson h1")).toBeVisible();
}

test("all 17 slides render without missing assets, script errors or horizontal overflow", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (
      response.url().startsWith("http://127.0.0.1:3000") &&
      response.status() >= 400
    )
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("/");
  await expect(page.locator(".sidebar-thumb")).toHaveCount(17);
  expect(
    await page
      .locator(".slide-container")
      .evaluate((el) => el.getBoundingClientRect().x),
  ).toBeGreaterThanOrEqual(0);
  if (page.viewportSize().width >= 1024) {
    expect(
      await page
        .locator("#sidebar-drawer")
        .evaluate((el) => el.getBoundingClientRect().right <= innerWidth + 1),
    ).toBe(true);
  }
  for (let number = 1; number <= slides.length; number++) {
    await goToSlide(page, number);
    const frame = frameFor(page);
    await frame.locator("body").evaluate(() => document.fonts.ready);
    expect(
      await frame
        .locator("body")
        .evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
      `slide ${number} fits`,
    ).toBe(true);
    expect(
      await frame
        .locator("img")
        .evaluateAll((images) =>
          images.every((img) => img.complete && img.naturalWidth > 0),
        ),
      `slide ${number} images loaded`,
    ).toBe(true);
    await expect(page.locator("#slide-index-footer")).toHaveText(
      `${String(number).padStart(2, "0")} / 17`,
    );
  }
  await expect(
    page.getByRole("button", { name: "Next slide", exact: true }),
  ).toBeDisabled();
  expect(errors).toEqual([]);
  await page.screenshot({
    path: `test-results/${test.info().project.name}-reflection.png`,
  });
});

test("iframe navigation, theme sync, deep links and mobile drawer work", async ({
  page,
}) => {
  await page.goto("/#slide-1");
  await frameFor(page)
    .getByRole("button", { name: "Start the lesson" })
    .click();
  await expect(page.locator("#slide-index-footer")).toHaveText("02 / 17");
  await page.getByRole("button", { name: /Switch to .* mode/ }).click();
  const dark = await page
    .locator("html")
    .evaluate((el) => el.classList.contains("dark"));
  expect(
    await frameFor(page)
      .locator("html")
      .evaluate((el) => el.classList.contains("dark")),
  ).toBe(dark);
  const hasDrawer = page.viewportSize().width < 1024;
  if (hasDrawer) {
    await page.getByRole("button", { name: "Open slide navigation" }).click();
    await expect(
      page.getByRole("button", { name: "Open slide navigation" }),
    ).toHaveAttribute("aria-expanded", "true");
  }
  await page
    .getByRole("button", {
      name: "Slide 16: Writing a Complaint Email",
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/#slide-16$/);
  await expect(
    frameFor(page).getByRole("heading", { name: "A Complaint Email" }),
  ).toBeVisible();
  if (hasDrawer)
    await expect(
      page.getByRole("button", { name: "Open slide navigation" }),
    ).toHaveAttribute("aria-expanded", "false");
  await page.reload();
  await expect(
    frameFor(page).getByRole("heading", { name: "A Complaint Email" }),
  ).toBeVisible();
  // Messages from an inactive frame must not advance the reader.
  await page
    .locator(".slide:not(.active) iframe")
    .first()
    .evaluate((iframe) =>
      iframe.contentWindow.parent.postMessage(
        { type: "BEC_NAV", action: "next" },
        location.origin,
      ),
    );
  await expect(page.locator("#slide-index-footer")).toHaveText("16 / 17");
});

test("quiz scoring, answer keys, persistence and reset work", async ({
  page,
}) => {
  await page.goto("/#slide-7");
  const frame = frameFor(page);
  await frame.getByRole("button", { name: "Check answers" }).click();
  await expect(frame.locator(".result")).toContainText("0 / 7 correct");
  for (const [i, q] of pastaQuestions.entries()) {
    if (q.options)
      await frame
        .locator(`input[name="answer-${i}"][value="${q.answer}"]`)
        .check();
    else
      await frame.locator(`[name="answer-${i}"]`).fill(q.answer.toUpperCase());
  }
  await frame.getByRole("button", { name: "Check answers" }).click();
  await expect(frame.locator(".result")).toContainText("7 / 7 correct");
  await page.reload();
  await frame.getByRole("button", { name: "Check answers" }).click();
  await expect(frame.locator(".result")).toContainText("7 / 7 correct");
  await frame.getByText("Show answer key", { exact: true }).click();
  await expect(frame.locator(".answer-key")).toHaveAttribute("open", "");
  await frame.getByRole("button", { name: "Try again" }).click();
  await expect(frame.locator("input:checked")).toHaveCount(0);
  await expect(frame.locator(".word-input").first()).toHaveValue("");
  await expect(frame.locator(".result")).toBeEmpty();
});

test("matching, grouping and listening answer keys are correct", async ({
  page,
}) => {
  await page.goto("/");
  for (const [number, answers] of [
    [3, [2, 4, 0, 3, 1].map((_, i) => [2, 4, 0, 3, 1].indexOf(i))],
    [8, [2, 4, 1, 0, 3]],
    [10, steakQuestions.map((q) => q.answer)],
    [14, sorting.map((s) => s[1])],
    [15, situations.flatMap(([, expressions], i) => expressions.map(() => i))],
  ]) {
    await goToSlide(page, number);
    const frame = frameFor(page);
    for (const [i, answer] of answers.entries()) {
      if (number === 10)
        await frame
          .locator(`input[name="answer-${i}"][value="${answer}"]`)
          .check();
      else
        await frame
          .locator(`select[name="answer-${i}"]`)
          .selectOption(String(answer));
    }
    await frame.getByRole("button", { name: "Check answers" }).click();
    await expect(frame.locator(".result")).toContainText(
      `${answers.length} / ${answers.length} correct`,
    );
  }
});

test("unjumble works by tapping words and by keyboard", async ({ page }) => {
  await page.goto("/#slide-13");
  const frame = frameFor(page);
  for (const word of ["This", "dish", "is", "too", "spicy."])
    await frame
      .locator(".word-bank")
      .getByRole("button", { name: word, exact: true })
      .click();
  await frame.getByRole("button", { name: "Check sentence" }).click();
  await expect(frame.locator(".result")).toContainText("Correct");
  await frame.getByRole("button", { name: "Next sentence" }).click();
  const firstWord = frame
    .locator(".word-bank")
    .getByRole("button", { name: "There’s", exact: true });
  await firstWord.focus();
  await page.keyboard.press("Enter");
  await expect(frame.locator(".sentence-answer")).toContainText("There’s");
  await frame
    .getByRole("button", { name: "Remove There’s from sentence" })
    .click();
  await expect(frame.locator(".sentence-answer")).toContainText(
    "Build your sentence here",
  );
});

test("writing counts words, persists, downloads, and never hijacks typing", async ({
  page,
}) => {
  await page.goto("/#slide-16");
  const frame = frameFor(page);
  const draft =
    "Dear Manager, I visited your restaurant on Saturday evening with my family. There was a problem with my meal. The chicken was cold and the waiter did not replace it. I would like a refund for the meal, please. Thank you for your help.";
  await frame
    .getByRole("textbox", { name: "Your complaint email" })
    .fill(draft);
  await expect(frame.locator(".word-count")).toHaveClass(/in-range/);
  await page.keyboard.press("Space");
  await expect(page.locator("#slide-index-footer")).toHaveText("16 / 17");
  await page.reload();
  await expect(frame.getByRole("textbox")).toHaveValue(draft + " ");
  const download = page.waitForEvent("download");
  await frame.getByRole("button", { name: "Download email" }).click();
  expect((await download).suggestedFilename()).toBe(
    "restaurant-complaint-email.txt",
  );
  await frame.getByRole("button", { name: "Clear draft", exact: true }).click();
  await expect(frame.getByRole("textbox")).not.toHaveValue("");
  await frame.getByRole("button", { name: "Confirm clear draft" }).click();
  await expect(frame.getByRole("textbox")).toHaveValue("");
});

test("video loads only on demand and stops when leaving the slide", async ({
  page,
}) => {
  // A local stub tests lifecycle without relying on third-party playback in CI.
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<html><body>Video player</body></html>",
    }),
  );
  await page.goto("/#slide-5");
  const frame = frameFor(page);
  await expect(frame.locator(".video-stage iframe")).toHaveCount(0);
  await frame
    .getByRole("button", { name: "Play Restaurant Complaints" })
    .click();
  await expect(frame.locator(".video-stage iframe")).toHaveCount(1);
  await page.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(
    page
      .frameLocator(".slide:nth-of-type(5) iframe")
      .locator(".video-stage iframe"),
  ).toHaveCount(0);
});

test("infographic enlarges and closes accessibly", async ({ page }) => {
  await page.goto("/#slide-12");
  const frame = frameFor(page);
  await frame
    .getByRole("button", {
      name: "Enlarge the restaurant apologies infographic",
    })
    .click();
  await expect(frame.getByRole("dialog")).toBeVisible();
  await frame.getByRole("button", { name: "Close image" }).click();
  await expect(frame.getByRole("dialog")).not.toBeVisible();
  await frame
    .getByText("Useful expressions · accessible text version", { exact: true })
    .click();
  await expect(
    frame.getByRole("heading", { name: "Refusing an apology" }),
  ).toBeVisible();
});
