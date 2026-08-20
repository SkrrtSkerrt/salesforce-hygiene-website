import { expect, test } from "@playwright/test";

const canonicalOffer =
  "Three free, fixed-scope, read-only pilot assessments. Opt in through a public non-data fit-check issue and provide structured feedback. No cold outreach or hidden sales pressure. Salesforce or customer evidence is never accepted here; any later authorized technical material uses a separate governed channel.";
const primaryCTA = "Open a Non-Data Fit-Check Issue";
const applyNavLabel = "Apply";
const pilotIssueUrl =
  "https://github.com/SkrrtSkerrt/salesforce-hygiene-website/issues/new?template=pilot-fit-check.yml";
const pagesMode = process.env.GITHUB_PAGES === "true";
const homePath = pagesMode ? "/salesforce-hygiene-website/" : "/";
const pagePath = (path: string) => `${homePath}${path}`;

const expectedFieldLabels = [
  "Full name - required",
  "Business email or approved contact address - required",
  "Applicant company or organization name - optional",
  "Role or title - required",
  "Organization-size range - required",
  "Salesforce team-size range - required",
  "Approximate Salesforce org-age range - required",
  "Primary hygiene concern - required",
  "Sandbox availability - required",
  "Authority to approve a pilot - required",
  "Onboarding and feedback availability - required",
  "Operator type - optional",
  "Cleanup, migration, or handoff timeframe - optional",
];

test("home page renders the locked offer and permanent website boundary", async ({
  page,
}) => {
  await page.goto(homePath);
  await expect(
    page.getByRole("heading", {
      name: /Find selected Salesforce Org Hygiene risks before cleanup, migration, or handoff\./i,
    }),
  ).toBeVisible();
  await expect(page.getByText(canonicalOffer, { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: primaryCTA })).toHaveCount(1);
  await expect(page.getByRole("link", { name: applyNavLabel })).toHaveAttribute(
    "href",
    pilotIssueUrl,
  );
  await expect(page.getByRole("link", { name: primaryCTA })).toHaveAttribute(
    "href",
    pilotIssueUrl,
  );
  await expect(
    page.getByRole("link", { name: "Open the issue template" }),
  ).toHaveAttribute("href", pilotIssueUrl);
  await expect(
    page.getByText(/Salesforce or customer evidence is never accepted here/i),
  ).toBeVisible();
  await expect(
    page.getByText("Does this website connect to Salesforce?", { exact: true }),
  ).toBeVisible();
  const privacy = page.locator("#privacy");
  await expect(
    privacy.getByText(
      /public GitHub issue template is the only non-data fit-check path/i,
    ),
  ).toBeVisible();
  await expect(
    privacy.getByText(
      /Do not include restricted Salesforce material, customer material/i,
    ),
  ).toBeVisible();
  const apply = page.locator("#apply");
  await expect(
    apply.getByText(/disabled controls show the proposed intake shape/i),
  ).toBeVisible();
  await expect(
    privacy.getByText(
      /GitHub account controls: close, delete, edit, or redact/i,
    ),
  ).toBeVisible();
  await expect(
    privacy.getByText(
      /Technical-pilot retention and deletion terms require a later written gate/i,
    ),
  ).toBeVisible();
  await expect(
    privacy.getByText(/No analytics, scripts, iframes, form submission/i),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: /Independent informational site\. No implied affiliation or guarantee\./i,
    }),
  ).toBeVisible();
  const legal = page.locator("#legal");
  await expect(
    legal.getByText(
      /not affiliated with, sponsored by, or endorsed by Salesforce/i,
    ),
  ).toBeVisible();
  await expect(
    legal.getByText(
      /All rights reserved unless a separate written license is provided/i,
    ),
  ).toBeVisible();
  await expect(
    legal.getByText(/Salesforce is a trademark of Salesforce, Inc\./i),
  ).toBeVisible();
  await expect(
    legal.getByText(
      /No legal, security, compliance, financial, or professional advice/i,
    ),
  ).toBeVisible();
  await expect(
    legal.getByText(/No production support, managed service, hosted product/i),
  ).toBeVisible();
  await expect(
    legal.getByText(/scanner capability descriptions are bounded/i),
  ).toBeVisible();
});

test("fictional sample is embedded, provenance-limited, and not a standalone route", async ({
  page,
}) => {
  await page.goto(homePath);
  const sample = page.locator("#sample-report");
  await expect(
    sample.getByText(
      /Fictional demonstration report\. It contains no customer/i,
    ),
  ).toBeVisible();
  await expect(
    sample.getByText(/Hand-authored fictional visual mockup; not generated/i),
  ).toBeVisible();
  await expect(sample.getByText("Example findings")).toBeVisible();
  await expect(sample.getByText("2", { exact: true })).toBeVisible();
  await expect(page.locator('a[href="/sample-report/"]')).toHaveCount(0);

  const response = await page.goto(pagePath("sample-report/"));
  expect(response?.status()).toBe(404);
});

test("inert form matches the constrained field inventory and has no submission surface", async ({
  page,
}) => {
  await page.goto(homePath);
  const form = page.getByRole("group", {
    name: "No submission endpoint exists.",
  });

  await expect(form).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
  await expect(form.locator("textarea")).toHaveCount(0);
  await expect(form.locator('input[type="file"]')).toHaveCount(0);
  await expect(form.locator("input")).toHaveCount(5);
  await expect(form.locator("select")).toHaveCount(9);
  await expect(
    form.locator("input:enabled, select:enabled, button:enabled"),
  ).toHaveCount(0);
  await expect(
    form.getByText(/No unrestricted message or interest field is part of v1/i),
  ).toBeVisible();

  for (const label of expectedFieldLabels) {
    await expect(form.getByText(label, { exact: true })).toBeVisible();
  }

  for (const id of [
    "full-name",
    "business-email",
    "organization-name",
    "role-title",
    "organization-size",
    "salesforce-team-size",
    "org-age",
    "hygiene-concern",
    "sandbox-availability",
    "approval-authority",
    "conversation-willingness",
    "operator-type",
    "timeframe",
  ]) {
    await expect(form.locator(`label[for="${id}"]`)).toHaveCount(1);
    await expect(form.locator(`#${id}`)).toHaveCount(1);
  }

  await expect(form.locator("#full-name")).toHaveAttribute("maxlength", "100");
  await expect(form.locator("#business-email")).toHaveAttribute(
    "type",
    "email",
  );
  await expect(form.locator("#organization-name")).toHaveAttribute(
    "maxlength",
    "120",
  );
  await expect(form.locator("#consent-acknowledgement")).toHaveAttribute(
    "type",
    "checkbox",
  );
});

test("production route tree excludes discarded prototypes", async ({
  page,
}) => {
  for (const route of [
    "/technical-evidence/",
    "/operator-service/",
    "/sample-report/",
  ]) {
    const response = await page.goto(pagePath(route.slice(1)));
    expect(response?.status(), route).toBe(404);
  }
});

test("published metadata and crawler directives permit indexing", async ({
  page,
}) => {
  await page.goto(homePath);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "index, follow",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary",
  );

  const robots = await page.request.get(pagePath("robots.txt"));
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain("Allow: /");
  expect(await robots.text()).toContain(
    "Sitemap: https://skrrtskerrt.github.io/salesforce-hygiene-website/sitemap.xml",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    pagesMode
      ? "https://skrrtskerrt.github.io/salesforce-hygiene-website/"
      : "https://skrrtskerrt.github.io/",
  );
});

test("built page makes no third-party requests or client-side collection calls", async ({
  page,
}) => {
  const requested = [] as string[];
  page.on("request", (request) => requested.push(request.url()));

  await page.goto(homePath);
  await page.waitForLoadState("networkidle");

  expect(requested.length).toBeGreaterThan(0);
  for (const url of requested) {
    expect(url).toMatch(
      pagesMode
        ? /^http:\/\/127\.0\.0\.1:4321\/salesforce-hygiene-website\//
        : /^http:\/\/127\.0\.0\.1:4321\//,
    );
  }
  await expect(page.locator("script, iframe")).toHaveCount(0);
  await expect(
    page.locator(
      'form[action], form[method], script[src^="http"], iframe[src^="http"], link[rel="stylesheet"][href^="http"]',
    ),
  ).toHaveCount(0);
});

for (const viewport of [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
]) {
  test(`layout has no horizontal overflow at ${viewport.width}x${viewport.height}`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto(homePath);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeFalsy();
    await expect(page.locator("#apply")).toBeVisible();
  });
}

test("skip navigation and reduced-motion policy are active", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(homePath);
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await skipLink.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});
