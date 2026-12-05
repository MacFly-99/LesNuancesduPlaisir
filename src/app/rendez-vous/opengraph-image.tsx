import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "Prendre rendez-vous — Les Nuances du Plaisir";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: "Organisez votre rencontre",
    subtitle: "Réservez votre séance en ligne, en toute confidentialité",
  });
}
