import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FadeIn } from "@/components/ui/fade-in";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildGraph, webPageSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/config";
import { RendezVousClient } from "./rendez-vous-client";

export const metadata: Metadata = buildMetadata({
  title: "Prendre rendez-vous | Les Nuances du Plaisir",
  description:
    "Réservez votre séance de sexothérapie en ligne : séance de 1h ou 1h30, en présentiel à Haut Valromey ou en distanciel. Confirmation immédiate et confidentialité garantie.",
  path: "/rendez-vous",
  keywords: [
    "prendre rendez-vous sexothérapie",
    "réserver sexothérapie",
    "consultation sexothérapie en ligne",
    "sexothérapie Haut Valromey",
  ],
});

export default function RendezVousPage() {
  const breadcrumbItems = [
    { name: "Accueil", href: "/" },
    { name: "Rendez-vous", href: "/rendez-vous" },
  ];
  const breadcrumb = breadcrumbSchema(breadcrumbItems);

  const graph = buildGraph([
    webPageSchema({
      url: `${SITE_URL}/rendez-vous`,
      name: "Prendre rendez-vous",
      description:
        "Réservez votre séance de sexothérapie en ligne, en présentiel ou en distanciel.",
      breadcrumbId: breadcrumb["@id"] as string,
    }),
    breadcrumb,
  ]);

  return (
    <main className="min-h-screen bg-background py-20 md:py-32 relative overflow-hidden">
      <JsonLd data={graph} />

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] w-[30%] h-[30%] rounded-full bg-sage-light/40 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <Breadcrumbs items={breadcrumbItems} align="center" className="mb-8" />
        <FadeIn className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Organisez votre rencontre
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choisissez la durée de votre séance, puis sélectionnez le créneau
            qui vous convient. La prise de rendez-vous se fait en toute
            confidentialité.
          </p>
        </FadeIn>

        <RendezVousClient />
      </div>
    </main>
  );
}
