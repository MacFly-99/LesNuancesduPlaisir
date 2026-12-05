import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT,
  ADDRESS,
  HOURS,
  FOUNDER,
  ORG_ID,
  WEBSITE_ID,
  PERSON_ID,
  LOCAL_BUSINESS_ID,
} from "./config";

type Schema = Record<string, unknown>;

export function organizationSchema(): Schema {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 1200,
      height: 630,
    },
    image: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    founder: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressCountry: ADDRESS.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phone,
      email: CONTACT.email,
      contactType: "customer service",
      availableLanguage: ["French"],
      areaServed: ADDRESS.country,
    },
    sameAs: [],
  };
}

export function websiteSchema(): Schema {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "fr-FR",
  };
}

export function personSchema(): Schema {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    worksFor: { "@id": ORG_ID },
    url: `${SITE_URL}/a-propos`,
    knowsAbout: [
      "Sexothérapie",
      "Thérapie de couple",
      "Bien-être intime",
      "Guérison holistique",
      "Spiritualité",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: ADDRESS.city,
      addressCountry: ADDRESS.country,
    },
  };
}

export function localBusinessSchema(): Schema {
  return {
    "@type": "MedicalBusiness",
    "@id": LOCAL_BUSINESS_ID,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    priceRange: "€€",
    medicalSpecialty: "Psychiatric",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      postalCode: ADDRESS.postalCode,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      addressCountry: ADDRESS.country,
    },
    areaServed: [
      { "@type": "Country", name: ADDRESS.countryName },
      { "@type": "AdministrativeArea", name: ADDRESS.region },
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...HOURS.days],
      opens: HOURS.opens,
      closes: HOURS.closes,
    },
    founder: { "@id": PERSON_ID },
    parentOrganization: { "@id": ORG_ID },
    sameAs: [],
  };
}

interface ServiceInput {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export function serviceSchema(service: ServiceInput, position: number): Schema {
  const prices = service.price.match(/(\d+)/g) ?? [];

  let offers: Schema | undefined;
  if (prices.length >= 2 && service.price.includes("à")) {
    offers = {
      "@type": "AggregateOffer",
      lowPrice: prices[0],
      highPrice: prices[prices.length - 1],
      priceCurrency: "EUR",
    };
  } else if (prices.length === 1) {
    offers = {
      "@type": "Offer",
      price: prices[0],
      priceCurrency: "EUR",
    };
  }

  return {
    "@type": "Service",
    "@id": `${SITE_URL}/accompagnements#service-${position}`,
    name: service.name,
    description: service.description,
    provider: { "@id": LOCAL_BUSINESS_ID },
    serviceType: "Sexothérapie",
    areaServed: { "@type": "Country", name: ADDRESS.countryName },
    ...(offers && { offers }),
  };
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function breadcrumbSchema(
  items: BreadcrumbItem[],
  idSuffix = "breadcrumb",
): Schema {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${items[items.length - 1].href}#${idSuffix}`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

interface WebPageInput {
  url: string;
  name: string;
  description: string;
  breadcrumbId?: string;
  type?: "WebPage" | "ContactPage" | "AboutPage" | "CollectionPage";
}

export function webPageSchema({
  url,
  name,
  description,
  breadcrumbId,
  type = "WebPage",
}: WebPageInput): Schema {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": LOCAL_BUSINESS_ID },
    inLanguage: "fr-FR",
    ...(breadcrumbId && { breadcrumb: { "@id": breadcrumbId } }),
  };
}

interface FaqItem {
  question: string;
  answer: string;
}

export function faqSchema(items: FaqItem[]): Schema {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildGraph(schemas: Schema[]): Schema {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}

export function siteGraph(): Schema {
  return buildGraph([
    organizationSchema(),
    websiteSchema(),
    personSchema(),
    localBusinessSchema(),
  ]);
}
