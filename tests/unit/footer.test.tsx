import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layout/footer";

describe("Composant: Footer", () => {
  it("doit afficher l'adresse, le téléphone et les liens légaux", () => {
    render(<Footer />);

    expect(screen.getByText("9 Route des Terments")).toBeInTheDocument();
    expect(screen.getByText("01260 Haut Valromey")).toBeInTheDocument();
    expect(screen.getByText("+33 6 51 40 34 15")).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /Mentions légales/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Politique de confidentialité/i }),
    ).toBeInTheDocument();
  });
});
