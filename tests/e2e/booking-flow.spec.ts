import { test, expect } from "@playwright/test";

test.describe("Parcours de Réservation", () => {
  test("doit afficher les options de durée et charger le calendrier", async ({
    page,
  }) => {
    await page.goto("/rendez-vous");

    // Vérification des boutons
    await expect(
      page.getByRole("button", { name: "Séance de 1h 60 min", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Séance de 1h30 90 min", exact: true }),
    ).toBeVisible();

    // Vérification des conditions
    await expect(page.getByText("Conditions de réservation")).toBeVisible();

    // 1. On attend que le composant dynamique ait fini de charger (le texte disparaît)
    await expect(page.getByText("Chargement du calendrier...")).toBeHidden({
      timeout: 15000,
    });

    // 2. On vérifie que notre conteneur est bien affiché
    await expect(page.getByTestId("cal-embed-wrapper")).toBeVisible();

    // 3. On vérifie que l'iframe générée par Cal.com est bien injectée dans le DOM
    // On prend la première iframe de la page pour éviter les problèmes d'ID dynamique
    const calIframe = page.locator("iframe").first();
    await expect(calIframe).toBeAttached({ timeout: 30000 }); // 30s max au cas où le réseau est lent
  });
});
