const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lesnuancesduplaisir.vercel.app";

export const SITE_URL = rawUrl.replace(/\/$/, "");
export const SITE_NAME = "Les Nuances du Plaisir";
export const SITE_TAGLINE = "Sexothérapie & Guérison";
export const SITE_DESCRIPTION =
  "Accompagnement en sexothérapie pour une vie intime épanouie. Séances individuelles, en couple, présentiel ou distanciel.";

export const CONTACT = {
  email: "isaacpro.beral@gmail.com",
  phone: "+33651403415",
  phoneDisplay: "+33 6 51 40 34 15",
} as const;

export const ADDRESS = {
  street: "9 Route des Terments",
  postalCode: "01260",
  city: "Haut Valromey",
  country: "FR",
  countryName: "France",
  region: "Auvergne-Rhône-Alpes",
} as const;

export const HOURS = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const,
  opens: "09:00",
  closes: "17:00",
} as const;

export const FOUNDER = {
  name: "Isaac Beral",
  jobTitle: "Sexothérapeute",
} as const;

// Identifiants @id stables (utilisés comme références croisées dans tous les schemas)
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
