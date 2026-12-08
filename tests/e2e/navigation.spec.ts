import { test, expect } from "@playwright/test";

test.describe("Navigation Globale", () => {
  test("doit naviguer vers la page Accompagnements depuis la page d'accueil", async ({
    page,
  }) => {
    await page.goto("/");

    // Vérifie qu'on est sur la home
    await expect(page).toHaveTitle(/Les Nuances du Plaisir/);

    // On cible le lien dans la navigation principale (desktop)
    const navLink = page
      .locator("header nav")
      .getByRole("link", { name: "Accompagnements", exact: true });

    // On attend que le clic déclenche le changement d'URL
    await Promise.all([
      page.waitForURL(/.*accompagnements/, { timeout: 10000 }),
      navLink.click(),
    ]);

    // Vérifie le titre H1
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Mes accompagnements",
    );
  });

  test("doit fonctionner sur mobile (Menu Burger)", async ({ page }) => {
    // On force la taille de l'écran en mobile
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Le menu desktop doit être caché, on ouvre le menu mobile
    await page.getByRole("button", { name: /Menu/i }).click();

    // On attend que le tiroir s'ouvre et on clique sur "À propos"
    const mobileLink = page.getByRole("link", {
      name: "À propos",
      exact: true,
    });

    await Promise.all([
      page.waitForURL(/.*a-propos/, { timeout: 10000 }),
      mobileLink.click(),
    ]);

    await expect(page).toHaveURL(/.*a-propos/);
  });
});
