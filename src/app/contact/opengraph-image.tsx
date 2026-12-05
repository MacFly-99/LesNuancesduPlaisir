import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";

export const alt = "Contact — Les Nuances du Plaisir";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: "Contactez-moi",
    subtitle: "Une question ? Écrivez-moi, réponse sous 48h",
  });
}
