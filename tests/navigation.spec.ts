import { test, expect } from "@playwright/test";
import { instant } from "@next/playwright";

test.describe("Navigation from home to sub-sections", () => {
  test.describe("Blocking section (/shop)", () => {
    test("navigates to Shop Shoes — blocks without instant shell", async ({
      page,
    }) => {
      await page.goto("/");

      await instant(page, async () => {
        await page.click('a[href="/shop/shoes"]');

        // Navigation blocks — home page stays visible, shop shell never appears
        await expect(
          page.getByText("Instant Navigation Playground")
        ).toBeVisible();
        await expect(
          page.getByRole("heading", { name: "Shop (Blocking Demo)" })
        ).not.toBeVisible();
      });

      // After instant mode, data eventually loads
      await expect(page.getByText("Running Shoes")).toBeVisible();
      await expect(page.getByText("$129")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });

    test("navigates to Shop Hats — blocks without instant shell", async ({
      page,
    }) => {
      await page.goto("/");

      await instant(page, async () => {
        await page.click('a[href="/shop/hats"]');

        // Navigation blocks — home page stays visible, shop shell never appears
        await expect(
          page.getByText("Instant Navigation Playground")
        ).toBeVisible();
        await expect(
          page.getByRole("heading", { name: "Shop (Blocking Demo)" })
        ).not.toBeVisible();
      });

      await expect(page.getByText("Baseball Cap")).toBeVisible();
      await expect(page.getByText("$34")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });
  });

  test.describe("Instant section (/store)", () => {
    test.beforeEach(async ({ page }) => {
      // Warm the prefetch cache by visiting both store pages
      await page.goto("/store/shoes");
      await expect(page.getByText("Running Shoes")).toBeVisible();

      await page.goto("/store/hats");
      await expect(page.getByText("Baseball Cap")).toBeVisible();

      // Navigate to home for the actual test
      await page.click('a[href="/"]');
      await expect(
        page.getByText("Instant Navigation Playground")
      ).toBeVisible();
    });

    test("navigates to Store Shoes — shell renders instantly", async ({
      page,
    }) => {
      await instant(page, async () => {
        await page.click('a[href="/store/shoes"]');

        // The store layout shell renders instantly
        await expect(
          page.getByRole("heading", { name: "Store (Instant Demo)" })
        ).toBeVisible();

        // Inventory is dynamic — shows Suspense fallback
        await expect(
          page.getByText("Checking availability...")
        ).toBeVisible();
      });

      // After instant mode, dynamic data streams in
      await expect(page.getByText("Running Shoes")).toBeVisible();
      await expect(page.getByText("$129")).toBeVisible();
      await expect(page.getByText(/in stock/).first()).toBeVisible();
    });

    test("navigates to Store Hats — shell renders instantly", async ({
      page,
    }) => {
      await instant(page, async () => {
        await page.click('a[href="/store/hats"]');

        await expect(
          page.getByRole("heading", { name: "Store (Instant Demo)" })
        ).toBeVisible();

        await expect(
          page.getByText("Checking availability...")
        ).toBeVisible();
      });

      await expect(page.getByText("Baseball Cap")).toBeVisible();
      await expect(page.getByText("$34")).toBeVisible();
      await expect(page.getByText(/in stock/).first()).toBeVisible();
    });
  });

  test.describe("Direct navigation (server render)", () => {
    test("direct load of /shop/shoes shows root loading skeleton", async ({
      page,
      baseURL,
    }) => {
      await instant(page, async () => {
        await page.goto("/shop/shoes");

        // On a server render, the root Suspense catches async work
        await expect(page.getByText("Loading page...")).toBeVisible();
      }, { baseURL });

      await expect(page.getByText("Running Shoes")).toBeVisible();
      await expect(page.getByText("$129")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });

    test("direct load of /shop/hats shows root loading skeleton", async ({
      page,
      baseURL,
    }) => {
      await instant(page, async () => {
        await page.goto("/shop/hats");

        await expect(page.getByText("Loading page...")).toBeVisible();
      }, { baseURL });

      await expect(page.getByText("Baseball Cap")).toBeVisible();
      await expect(page.getByText("$34")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });

    test("direct load of /store/shoes shows store shell with loading fallback", async ({
      page,
      baseURL,
    }) => {
      await instant(page, async () => {
        await page.goto("/store/shoes");

        // Store layout shell renders
        await expect(
          page.getByRole("heading", { name: "Store (Instant Demo)" })
        ).toBeVisible();

        // Inventory Suspense fallback
        await expect(
          page.getByText("Checking availability...")
        ).toBeVisible();
      }, { baseURL });

      await expect(page.getByText("Running Shoes")).toBeVisible();
      await expect(page.getByText("$129")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });

    test("direct load of /store/hats shows store shell with loading fallback", async ({
      page,
      baseURL,
    }) => {
      await instant(page, async () => {
        await page.goto("/store/hats");

        await expect(
          page.getByRole("heading", { name: "Store (Instant Demo)" })
        ).toBeVisible();

        await expect(
          page.getByText("Checking availability...")
        ).toBeVisible();
      }, { baseURL });

      await expect(page.getByText("Baseball Cap")).toBeVisible();
      await expect(page.getByText("$34")).toBeVisible();
      await expect(page.getByText(/in stock/)).toBeVisible();
    });
  });

  test.describe("useSearchParams section (/catalog)", () => {
    test.beforeEach(async ({ page }) => {
      // Warm the prefetch cache by visiting both catalog pages
      await page.goto("/catalog?category=shoes");
      await expect(
        page.getByRole("heading", { name: "Catalog: shoes" })
      ).toBeVisible();

      await page.goto("/catalog?category=hats");
      await expect(
        page.getByRole("heading", { name: "Catalog: hats" })
      ).toBeVisible();

      // Navigate to home for the actual test
      await page.click('a[href="/"]');
      await expect(
        page.getByText("Instant Navigation Playground")
      ).toBeVisible();
    });

    test("navigates to Catalog (shoes) — resolves synchronously on client nav", async ({
      page,
    }) => {
      await instant(page, async () => {
        await page.click('a[href="/catalog?category=shoes"]');

        await expect(
          page.getByRole("heading", { name: "Catalog: shoes" })
        ).toBeVisible();
        await expect(page.getByText("Running Shoes")).toBeVisible();
        await expect(page.getByText("Hiking Boots")).toBeVisible();
        await expect(page.getByText("Sneakers")).toBeVisible();
        await expect(page.getByText("Sandals")).toBeVisible();
      });
    });

    test("navigates to Catalog (hats) — resolves synchronously on client nav", async ({
      page,
    }) => {
      await instant(page, async () => {
        await page.click('a[href="/catalog?category=hats"]');

        await expect(
          page.getByRole("heading", { name: "Catalog: hats" })
        ).toBeVisible();
        await expect(page.getByText("Baseball Cap")).toBeVisible();
        await expect(page.getByText("Beanie")).toBeVisible();
        await expect(page.getByText("Sun Hat")).toBeVisible();
        await expect(page.getByText("Fedora")).toBeVisible();
      });
    });
  });
});
