import { test, expect, type Page } from "@playwright/test";

const background = (page: Page) =>
  page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor);
test("API navigation stays JSON, browser misses get a way home", async ({
  page,
}) => {
  for (const path of ["/api", "/api/absent"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    expect(await response?.json()).toEqual({ error: "Not found" });
  }
  for (const path of ["/absent", "/gallery"]) {
    await page.goto(path);
    await expect(page.getByRole("heading")).toHaveText("Page not found");
    await page.getByRole("link", { name: "Go home" }).click();
    await expect(page).toHaveURL("/");
  }
});

test("keyboard picker follows system, overrides it and survives a reload", async ({
  page,
}) => {
  await page.goto("/");
  const system = page.getByRole("radio", { name: "System" });
  await expect(system).toBeChecked();
  const light = await background(page);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect.poll(() => background(page)).not.toEqual(light);
  const dark = await background(page);
  await page.keyboard.press("Tab");
  await expect(system).toBeFocused();
  await expect(page.locator(".picker input:focus-visible + span")).toHaveCSS(
    "outline-style",
    "solid",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked();
  expect(await background(page)).toBe(light);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Dark" })).toBeChecked();
  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  await expect(page.getByRole("radio", { name: "Dark" })).toBeChecked();
  expect(await background(page)).toBe(dark);
  await page.getByText("System", { exact: true }).click();
  expect(await background(page)).toBe(light);
});

test("applies a saved mode before the client loads and survives a rebrand", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Dark", { exact: true }).click();
  const dark = await background(page);
  await page.route("**/assets/*.js", (route) => route.abort());
  await page.reload();
  expect(await background(page)).toEqual(dark);
  await page.unroute("**/assets/*.js");
  await page.reload();
  for (const name of ["Dark", "Light"]) {
    await page.getByText(name, { exact: true }).click();
    const before = await background(page);
    const style = await page.addStyleTag({
      content: ":root{--cold:#eefaf2;--midnight:#092a20}",
    });
    expect(await background(page)).not.toBe(before);
    expect(await page.evaluate(() => localStorage.getItem("appearance"))).toBe(
      name.toLowerCase(),
    );
    await style.evaluate((el) => el.parentNode?.removeChild(el));
  }
});

test("invalid or denied storage still permits local changes", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("appearance", "broken"));
  await page.goto("/");
  await expect(page.getByRole("radio", { name: "System" })).toBeChecked();
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    });
  });
  await page.goto("/unlisted");
  const light = await background(page);
  await page.getByText("Dark", { exact: true }).click();
  expect(await background(page)).not.toEqual(light);
  await page.getByRole("link", { name: "Go home" }).click();
  await expect(page.getByRole("radio", { name: "Dark" })).toBeChecked();
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(page.locator(".picker input:checked + span")).toHaveCSS(
    "text-decoration-line",
    "underline",
  );
});
