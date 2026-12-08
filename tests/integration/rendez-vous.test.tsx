import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RendezVousClient } from "@/app/rendez-vous/rendez-vous-client";

// On mock le composant Booking externe
vi.mock("@/components/marketing/booking", () => ({
  Booking: ({ calLink }: { calLink: string }) => (
    <div data-testid="mock-booking">Lien de réservation actuel : {calLink}</div>
  ),
}));

describe("Intégration: RendezVousClient", () => {
  it("doit changer de lien Cal.com lors du clic sur une autre option", async () => {
    render(<RendezVousClient />);

    // Utilisation de findByTestId car le composant est chargé dynamiquement (async)
    const initialBooking = await screen.findByTestId("mock-booking");
    expect(initialBooking).toHaveTextContent("consultation-de-1h");

    // On clique sur le bouton de 1h30
    const button1h30 = screen.getByRole("button", { name: /Séance de 1h30/i });
    fireEvent.click(button1h30);

    // On attend que le texte du composant mocké change
    const updatedBooking = await screen.findByTestId("mock-booking");
    expect(updatedBooking).toHaveTextContent("consultation-de-1h30");
  });
});
