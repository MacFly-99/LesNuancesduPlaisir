import { describe, it, expect } from "vitest";
import { services } from "@/data/services";

describe("Data: Services", () => {
  it("doit contenir exactement 3 services", () => {
    expect(services).toHaveLength(3);
  });

  it("chaque service doit avoir un titre, une description, un prix et une durée", () => {
    services.forEach((service) => {
      expect(service.title).toBeDefined();
      expect(service.description).toBeDefined();
      expect(service.price).toMatch(/€/); // Vérifie que le prix contient le symbole €
      expect(service.duration).toMatch(/h/); // Vérifie que la durée contient 'h'
    });
  });
});
