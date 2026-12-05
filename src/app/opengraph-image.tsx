import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/seo/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/config";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    title: "Révélez vos désirs, libérez votre authenticité",
    subtitle: "Accompagnement bienveillant en sexothérapie",
  });
}
