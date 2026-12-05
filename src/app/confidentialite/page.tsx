import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildGraph, webPageSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/config";

export const metadata: Metadata = buildMetadata({
  title: "Politique de Confidentialité | Les Nuances du Plaisir",
  description:
    "Politique de confidentialité du site Les Nuances du Plaisir : aucune collecte de données via ce site, RGPD, droits, cookies.",
  path: "/confidentialite",
  noIndex: true,
});

export default function ConfidentialitePage() {
  const breadcrumbItems = [
    { name: "Accueil", href: "/" },
    { name: "Politique de Confidentialité", href: "/confidentialite" },
  ];
  const breadcrumb = breadcrumbSchema(breadcrumbItems);

  const graph = buildGraph([
    webPageSchema({
      url: `${SITE_URL}/confidentialite`,
      name: "Politique de Confidentialité",
      description:
        "Politique de confidentialité du site Les Nuances du Plaisir.",
      breadcrumbId: breadcrumb["@id"] as string,
    }),
    breadcrumb,
  ]);

  return (
    <main className="min-h-screen bg-background py-20 md:py-32">
      <JsonLd data={graph} />
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <Breadcrumbs items={breadcrumbItems} align="center" className="mb-8" />
        <FadeIn>
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-10 text-center">
            Politique de Confidentialité
          </h1>

          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-border/50 space-y-8 text-foreground/80 leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif font-semibold text-secondary mb-4">
                1. Collecte des données
              </h2>
              <p>
                Ce site ne dispose d&apos;aucun formulaire de contact et ne
                collecte, ne stocke ni ne traite aucune donnée personnelle.
              </p>
              <p className="mt-4">
                Lorsque vous cliquez sur le lien « M&apos;écrire un email »,
                votre logiciel de messagerie s&apos;ouvre avec un message
                pré-rempli. Vous êtes libre de modifier ou supprimer ce contenu
                avant l&apos;envoi. Les informations que vous choisissez
                d&apos;inclure (nom, coordonnées, contenu du message) sont
                envoyées directement depuis votre boîte email vers la boîte
                email du praticien, sans transiter par ce site.
              </p>
              <p className="mt-4">
                Concernant la prise de rendez-vous, celle-ci est gérée par la
                plateforme <strong>Cal.com</strong>. Les données que vous y
                renseignez (nom, email, notes) sont soumises à leur propre
                politique de confidentialité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-semibold text-secondary mb-4">
                2. Utilisation des données
              </h2>
              <p>
                Les emails que vous nous envoyez sont utilisés exclusivement
                pour :
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Répondre à vos messages.</li>
                <li>
                  Gérer la planification de vos rendez-vous (via Cal.com).
                </li>
              </ul>
              <p className="mt-4">
                <strong>
                  Aucune donnée n&apos;est vendue, louée ou transmise à des
                  tiers à des fins commerciales.
                </strong>{" "}
                L&apos;accès à ces données est strictement réservé au praticien.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-semibold text-secondary mb-4">
                3. Durée de conservation
              </h2>
              <p>
                Les messages reçus par email sont conservés pendant une durée
                maximale de 3 ans à compter du dernier contact, puis supprimés.
                Les données liées aux rendez-vous sont conservées selon les
                obligations légales en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-semibold text-secondary mb-4">
                4. Vos droits (RGPD)
              </h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données
                (RGPD), vous disposez d&apos;un droit d&apos;accès, de
                rectification, de suppression et d&apos;opposition au traitement
                de vos données.
              </p>
              <p className="mt-2">
                Pour exercer ces droits, vous pouvez nous contacter par email à
                l&apos;adresse suivante :{" "}
                <strong>isaacpro.beral@gmail.com</strong>. Si vous estimez que
                vos droits ne sont pas respectés, vous pouvez adresser une
                réclamation à la CNIL (www.cnil.fr).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-semibold text-secondary mb-4">
                5. Cookies
              </h2>
              <p>
                Ce site n&apos;utilise pas de cookies publicitaires ou de
                traçage. Seuls des cookies strictement nécessaires au
                fonctionnement technique du site (ou de l&apos;outil de
                réservation Cal.com) peuvent être déposés sur votre navigateur
                lors de votre visite.
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </main>
  );
}
