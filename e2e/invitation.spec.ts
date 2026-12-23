import { test, expect } from "@playwright/test";

test("serves the validated invitation, reloads details and copies the clean home URL", async ({
  page,
  context,
  baseURL,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const event = await (await page.request.get("/api/invitation")).json();
  await page.goto("/?unshared=1");
  await expect(page.getByRole("heading")).toHaveText(event.title);
  await expect(page.locator("time")).toHaveAttribute(
    "datetime",
    event.startsAt,
  );
  await page.getByRole("link", { name: "Evening details" }).click();
  await expect(page.locator("main")).toBeFocused();
  await page.reload();
  await expect(page.getByText(event.details)).toBeVisible();
  await page.getByRole("button", { name: "Copy invitation link" }).click();
  await expect(page.getByRole("status")).toContainText("link copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    baseURL + "/",
  );
  await page.getByRole("link", { name: "Back to invitation" }).click();
  await expect(page).toHaveURL("/");
});

test("offers a selectable URL on clipboard denial", async ({
  page,
  baseURL,
}, info) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page.goto("/details");
  const button = page.getByRole("button", { name: "Copy invitation link" });
  if (info.project.name === "phone") await button.tap();
  else {
    await button.focus();
    await page.keyboard.press("Space");
  }
  const field = page.getByLabel("Copy this link manually");
  await expect(field).toHaveValue(baseURL + "/");
  expect(
    await field.evaluate(
      (el: HTMLInputElement) =>
        el.selectionStart === 0 && el.selectionEnd === el.value.length,
    ),
  ).toBe(true);
  await expect(page.getByRole("status")).toContainText("unavailable");
});

test("loading, invalid and failed responses lead to retry", async ({
  page,
}) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let count = 0;
  await page.route("**/api/invitation", async (route) => {
    if (count++ === 0) {
      await gate;
      await route.fulfill({ json: { broken: true } });
    } else if (count === 2) await route.fulfill({ status: 503 });
    else await route.continue();
  });
  await page.goto("/");
  await expect(page.getByRole("status")).toContainText("Opening");
  release();
  for (let i = 0; i < 2; i++) {
    await expect(page.getByRole("alert")).toBeVisible();
    await page.getByRole("button", { name: "Try again" }).click();
  }
  await expect(page.locator("time")).toBeVisible();
});

test("long content reflows at 320px with enlarged text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 650 });
  await page.route("**/api/invitation", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      json: {
        ...(await response.json()),
        title: "Winter".repeat(15),
        description: undefined,
      },
    });
  });
  await page.goto("/");
  await expect(page.getByRole("heading")).toHaveText("Winter".repeat(15));
  await page.addStyleTag({ content: "html{font-size:200%}" });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.getByRole("link", { name: "Evening details" }).click();
  await expect(
    page.getByRole("link", { name: "Back to invitation" }),
  ).toBeVisible();
});
