import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ContactPage from "@/app/contact/page";

describe("Intégration: Page Contact", () => {
  it("doit générer un lien mailto correct avec le sujet pré-rempli", () => {
    render(<ContactPage />);

    const emailButton = screen.getByRole("link", {
      name: /M'écrire un email/i,
    });

    const href = emailButton.getAttribute("href");
    expect(href).toContain("mailto:");
    expect(href).toContain("subject=Prise%20de%20contact");
  });
});
