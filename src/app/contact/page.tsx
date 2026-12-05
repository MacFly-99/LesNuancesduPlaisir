import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildGraph, webPageSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { SITE_URL, CONTACT } from "@/lib/seo/config";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Les Nuances du Plaisir",
  description:
    "Prenez contact pour toute question ou pour organiser votre première séance de sexothérapie. Email direct, réponse sous 48h ouvrées.",
  path: "/contact",
  keywords: [
    "contact sexothérapeute",
    "prendre rendez-vous sexothérapie",
    "email sexothérapeute Haut Valromey",
  ],
});

const MAILTO_HREF = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
  "Prise de contact — Les Nuances du Plaisir",
)}&body=${encodeURIComponent(
  "Bonjour,\n\nJe me permets de vous contacter au sujet de :\n\n\n\nNom : \nTéléphone (optionnel) : \n\nCordialement,",
)}`;

export default function ContactPage() {
  const breadcrumbItems = [
    { name: "Accueil", href: "/" },
    { name: "Contact", href: "/contact" },
  ];
  const breadcrumb = breadcrumbSchema(breadcrumbItems);

  const graph = buildGraph([
    webPageSchema({
      url: `${SITE_URL}/contact`,
      name: "Contact",
      description:
        "Prenez contact pour toute question ou pour organiser votre première séance de sexothérapie.",
      type: "ContactPage",
      breadcrumbId: breadcrumb["@id"] as string,
    }),
    breadcrumb,
  ]);

  return (
    <main className="min-h-screen bg-background py-20 md:py-32 relative overflow-hidden">
      <JsonLd data={graph} />

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-sage-light/30 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs
            items={breadcrumbItems}
            align="center"
            className="mb-8"
          />
          <FadeIn className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-secondary mb-4">
              Contactez-moi
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Bienvenue dans un monde de possibilités illimitées, où nous
              voyagerons ensemble à travers vos particularités pour une vie
              épanouie.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <FadeIn delay={0.2} className="h-full">
              <div className="h-full bg-white/60 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-border/50 shadow-sm">
                <h2 className="text-2xl font-serif font-semibold text-secondary mb-6">
                  Coordonnées
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-sage-light p-3 rounded-full text-sage-dark shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Adresse</p>
                      <p className="text-muted-foreground text-sm mt-1">
                        9 Route des Terments
                        <br />
                        01260 Haut Valromey
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-sage-light p-3 rounded-full text-sage-dark shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Horaires</p>
                      <p className="text-muted-foreground text-sm mt-1">
                        Lundi au Vendredi
                        <br />
                        9h00 - 17h00
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-sage-light p-3 rounded-full text-sage-dark shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Téléphone</p>
                      <a
                        href={`tel:${CONTACT.phone}`}
                        className="text-muted-foreground text-sm mt-1 inline-block hover:text-primary transition-colors"
                      >
                        {CONTACT.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-sage-light p-3 rounded-full text-sage-dark shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="text-muted-foreground text-sm mt-1 inline-block hover:text-primary transition-colors break-all"
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4} className="h-full">
              <div className="h-full flex flex-col bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border/40">
                <div className="bg-sage-light/60 w-14 h-14 rounded-full flex items-center justify-center text-sage-dark mb-6">
                  <MessageCircle className="w-7 h-7" />
                </div>

                <h2 className="text-2xl font-serif font-semibold text-secondary mb-3">
                  Écrivez-moi directement
                </h2>
                <p className="text-muted-foreground mb-6">
                  Une question, une hésitation, une envie de prendre rendez-vous
                  ? Le plus simple est de m&apos;envoyer un email. Je vous
                  réponds personnellement sous 48h ouvrées.
                </p>

                <a
                  href={MAILTO_HREF}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 h-14 text-base font-medium text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg"
                >
                  <Mail className="h-5 w-5" />
                  M&apos;écrire un email
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>

                <div className="mt-6 flex items-start gap-3 text-sm text-muted-foreground">
                  <ShieldCheck className="w-4 h-4 mt-0.5 shrink-0 text-sage-dark" />
                  <p>
                    Vos échanges restent strictement confidentiels. Aucune
                    donnée n&apos;est collectée ni stockée sur ce site.
                  </p>
                </div>

                <div className="mt-auto pt-8 border-t border-border/40">
                  <p className="text-sm text-muted-foreground">
                    Vous préférez la voix ?{" "}
                    <a
                      href={`tel:${CONTACT.phone}`}
                      className="font-medium text-primary hover:underline"
                    >
                      Appelez-moi au {CONTACT.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </main>
  );
}
