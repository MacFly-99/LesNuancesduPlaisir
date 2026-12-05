import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "À propos — Les Nuances du Plaisir";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: "À propos de mon parcours",
    subtitle: "Découvrez ma philosophie et mon approche de la sexothérapie",
  });
}
