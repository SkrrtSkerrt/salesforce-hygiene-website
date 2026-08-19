import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const homePath =
  process.env.GITHUB_PAGES === "true" ? "/salesforce-hygiene-website/" : "/";

for (const viewport of [
  { name: "mobile", width: 390, height: 844 },
  { name: "desktop", width: 1440, height: 900 },
]) {
  test(`home page has no automated WCAG A/AA violations at ${viewport.name}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto(homePath);
    await page.locator("details").evaluateAll((details) => {
      for (const detail of details) detail.setAttribute("open", "");
    });
    const results = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22a",
        "wcag22aa",
      ])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("404 page has no automated WCAG A/AA violations", async ({ page }) => {
  await page.goto(`${homePath}missing-page/`);
  const results = await new AxeBuilder({ page })
    .withTags([
      "wcag2a",
      "wcag2aa",
      "wcag21a",
      "wcag21aa",
      "wcag22a",
      "wcag22aa",
    ])
    .analyze();

  expect(results.violations).toEqual([]);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, follow",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});
