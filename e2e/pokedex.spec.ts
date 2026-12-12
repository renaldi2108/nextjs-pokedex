import { expect, test, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";

const shown = (page: Page, id: string) => page.getByTestId(id).filter({ visible: true });
const isPhone = () => test.info().project.name === "phone";
const cards = (page: Page) => page.locator('[data-testid^="pokemon-card-"]').filter({ visible: true });

async function shot(page: Page, name: string) {
  const dir = process.env.SHOTS;
  if (!dir) return;
  const project = test.info().project.name;
  await page.waitForTimeout(700);
  for (const scheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.waitForTimeout(450);
    await page.screenshot({ path: `${dir}/${project}-${name}-${scheme}.png` });
  }
  await page.emulateMedia({ colorScheme: "light" });
}

const placeholder = readFileSync("public/pokeball.webp");
test.beforeEach(async ({ page }) => {
  if (process.env.SHOTS) return;
  await page.route("**/_next/image?**", (route) =>
    route.fulfill({ body: placeholder, contentType: "image/webp" }),
  );
});

test("the list shows all 151 and searches by name or number", async ({ page }) => {
  await page.goto("/");
  await expect(cards(page)).toHaveCount(151);
  await expect(cards(page).first()).toContainText("Bulbasaur");
  await shot(page, "list");
  const search = shown(page, "search");
  await search.fill("char");
  await expect(cards(page)).toHaveCount(3);
  await expect(page).toHaveURL(/\?q=char$/);
  await search.fill("025");
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page).first()).toContainText("Pikachu");
  await search.fill("zzz");
  await expect(page.getByText("Tidak ditemukan").filter({ visible: true })).toBeVisible();
});

test("a refresh shows the list straight from the HTML, with no loading screen", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain("Bulbasaur");
  expect(html).toContain("Mew");
  expect(html).not.toContain("animate-pulse");
  expect(html).not.toContain("spin-splash");
});

test("a filtered link never shows the unfiltered list", async ({ page }) => {
  const seen: number[] = [];
  page.on("console", () => {});
  await page.addInitScript(() => {
    const counts: number[] = [];
    (window as unknown as { counts: number[] }).counts = counts;
    const tick = () => {
      const grid = document.querySelector("[data-pokedex-grid]");
      if (grid && getComputedStyle(grid).visibility !== "hidden") {
        counts.push(grid.querySelectorAll('[data-testid^="pokemon-card-"]').length);
      }
      if (counts.length < 200) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.goto("/?types=psychic");
  await expect(cards(page)).toHaveCount(14);
  seen.push(...(await page.evaluate(() => (window as unknown as { counts: number[] }).counts)));
  expect(seen.length).toBeGreaterThan(0);
  expect(seen.every((n) => n === 14)).toBe(true);
  await expect(page.locator("html")).not.toHaveAttribute("data-filter-pending");
});

test("types filter the list and tint the header; the URL keeps the filter", async ({ page }) => {
  await page.goto("/");
  const toggle = (type: string) => shown(page, isPhone() ? `type-chip-${type}` : `type-toggle-${type}`);
  await toggle("Fire").click();
  await toggle("Water").click();
  await expect(page).toHaveURL(/types=fire%2Cwater/);
  await expect(cards(page)).toHaveCount(12 + 32);
  if (!isPhone()) await expect(shown(page, "result-count")).toHaveText("44 dari 151 Pokémon");
  await shot(page, "list-fire-water");
  await page.reload();
  await expect(toggle("Fire")).toHaveAttribute("aria-pressed", "true");
  await expect(cards(page)).toHaveCount(44);
});

test("phone: the filter sheet sorts and filters only when applied", async ({ page }) => {
  test.skip(!isPhone(), "the sheet is the phone's filter");
  await page.goto("/");
  await page.getByTestId("open-filter").click();
  const sheet = page.getByTestId("filter-sheet");
  await expect(sheet).toBeVisible();
  await sheet.getByTestId("sort-Strongest").click();
  await sheet.getByRole("button", { name: "Psychic" }).click();
  await shot(page, "filter-sheet");
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/$/);
  await page.getByTestId("open-filter").click();
  await sheet.getByTestId("sort-Strongest").click();
  await sheet.getByRole("button", { name: "Psychic" }).click();
  await sheet.getByRole("button", { name: "Terapkan" }).click();
  await expect(page).toHaveURL(/types=psychic&sort=strongest/);
  await expect(cards(page).first()).toContainText("Mewtwo");
  await page.getByTestId("open-filter").click();
  await sheet.getByRole("button", { name: "Reset" }).click();
  await sheet.getByRole("button", { name: "Terapkan" }).click();
  await expect(cards(page)).toHaveCount(151);
});

test("desktop: the sidebar sorts and filters at once and resets", async ({ page }) => {
  test.skip(isPhone(), "the sidebar is the wide screen's filter");
  await page.goto("/");
  await expect(page.getByTestId("open-filter")).toBeHidden();
  const panel = shown(page, "filter-panel");
  await panel.getByTestId("sort-Strongest").click();
  await panel.getByTestId("type-toggle-Psychic").click();
  await expect(page).toHaveURL(/types=psychic&sort=strongest/);
  await expect(cards(page).first()).toContainText("Mewtwo");
  await expect(panel.getByTestId("type-toggle-Psychic")).toContainText("14");
  await panel.getByRole("button", { name: "Reset filter" }).click();
  await expect(cards(page)).toHaveCount(151);
  await expect(panel.getByRole("button", { name: "Reset filter" })).toBeDisabled();
});

test("a detail page shows about, stats and evolutions", async ({ page }) => {
  await page.goto("/");
  await cards(page).filter({ hasText: "Pikachu" }).getByRole("link").click();
  await expect(page).toHaveURL(/\/pokedex\/25$/);
  const detail = shown(page, "detail-screen");
  await expect(detail.getByRole("heading", { name: "Pikachu" })).toBeVisible();
  await expect(detail).toContainText("Mouse Pokémon");
  await expect(detail).toContainText("0.4 m");
  await expect(detail).toContainText("6.0 kg");
  await shot(page, "detail-about");
  if (isPhone()) await detail.getByRole("tab", { name: "Base Stats" }).click();
  await expect(detail.getByRole("meter", { name: "Speed" })).toHaveAttribute("aria-valuenow", "90");
  if (isPhone()) {
    await shot(page, "detail-stats");
    await detail.getByRole("tab", { name: "Evolution" }).click();
  }
  await expect(detail.getByTestId("evolution-26")).toContainText("Pakai item");
  await detail.getByTestId("evolution-26").click();
  await expect(page).toHaveURL(/\/pokedex\/26$/);
  if (isPhone()) {
    await shown(page, "detail-back").click();
    await expect(page).toHaveURL(/\/pokedex\/25$/);
  } else {
    await shown(page, "neighbour-previous").click();
    await expect(page).toHaveURL(/\/pokedex\/25$/);
    await shown(page, "neighbour-next").click();
    await expect(page).toHaveURL(/\/pokedex\/26$/);
  }
});

test("opened directly, a detail page leads back to the list; unknown numbers are not found", async ({ page }) => {
  await page.goto("/pokedex/6");
  await shot(page, "detail-charizard");
  if (isPhone()) {
    await shown(page, "detail-screen").getByRole("tab", { name: "Evolution" }).click();
    await shot(page, "detail-evolution");
    await shown(page, "detail-back").click();
  } else {
    await expect(shown(page, "neighbour-previous")).toContainText("Charmeleon");
    await shown(page, "detail-screen").getByRole("link", { name: "Pokedex" }).click();
  }
  await expect(page).toHaveURL(/\/$/);
  for (const bad of ["999", "abc", "0"]) {
    const missing = await page.goto(`/pokedex/${bad}`);
    expect(missing?.status()).toBe(404);
  }
  await page.goto("/pokedex/025");
  await expect(page).toHaveURL(/\/pokedex\/25$/);
  await page.goto("/pokedex/999");
  await expect(page.getByText("Pokemon tidak ditemukan")).toBeVisible();
});

test("favourites are kept in the browser", async ({ page }) => {
  await page.goto("/favorites");
  await expect(page.getByText("Belum ada favorit").filter({ visible: true })).toBeVisible();
  await page.goto("/");
  await cards(page).filter({ hasText: "Bulbasaur" }).getByRole("button").click();
  await cards(page).filter({ hasText: "Mewtwo" }).getByRole("button").click();
  await expect(cards(page).filter({ hasText: "Bulbasaur" }).getByRole("button")).toHaveAttribute("aria-pressed", "true");
  if (!isPhone()) await expect(shown(page, "open-favorites")).toContainText("2");
  await page.goto("/pokedex/7");
  await shown(page, "detail-favorite").click();
  await page.goto("/favorites");
  const grid = shown(page, "favorite-grid");
  await expect(grid.locator('[data-testid^="pokemon-card-"]')).toHaveCount(3);
  await shot(page, "favorites");
  await grid.getByTestId("pokemon-card-150").getByRole("button").click();
  await expect(grid.locator('[data-testid^="pokemon-card-"]')).toHaveCount(2);
  await page.reload();
  await expect(shown(page, "favorite-grid").locator('[data-testid^="pokemon-card-"]')).toHaveCount(2);
});

test("desktop: searching from another page opens the list with that search", async ({ page }) => {
  test.skip(isPhone(), "the top bar is the wide screen's");
  await page.goto("/pokedex/1");
  await shown(page, "search").fill("eevee");
  await shown(page, "search").press("Enter");
  await expect(page).toHaveURL(/\/\?q=eevee$/);
  await expect(cards(page)).toHaveCount(1);
});
