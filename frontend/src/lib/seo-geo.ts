export const SITE_URL = "https://godigitify.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const LOGO_URL = `${SITE_URL}/logo/GodigitifyColoredLogo.png`;
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Orbit+Signature+Walk+VIP+Road+Zirakpur+Chandigarh+140603";

export const GEO_META_TAGS: Record<string, string> = {
  "geo.region": "IN-PB",
  "geo.placename": "Chandigarh, Mohali, Zirakpur, Panchkula, Punjab, India",
  "geo.position": "30.6425;76.8173",
  ICBM: "30.6425, 76.8173",
};

export const PRIMARY_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Office 211, Second Floor, Orbit Signature Walk, VIP Road",
  addressLocality: "Zirakpur",
  addressRegion: "Punjab",
  postalCode: "140603",
  addressCountry: "IN",
};

export const PRIMARY_GEO = {
  "@type": "GeoCoordinates",
  latitude: 30.6425,
  longitude: 76.8173,
};

export const TRICITY_SERVICE_AREA = {
  "@type": "GeoCircle",
  geoMidpoint: {
    "@type": "GeoCoordinates",
    latitude: 30.7333,
    longitude: 76.7794,
  },
  geoRadius: "50000",
};

export const AREA_SERVED_ENTITIES = [
  {
    "@type": "City",
    name: "Chandigarh",
    sameAs: "https://en.wikipedia.org/wiki/Chandigarh",
  },
  {
    "@type": "City",
    name: "Mohali",
    alternateName: "Sahibzada Ajit Singh Nagar",
    sameAs: "https://en.wikipedia.org/wiki/Mohali",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Punjab",
    },
  },
  {
    "@type": "City",
    name: "Zirakpur",
    sameAs: "https://en.wikipedia.org/wiki/Zirakpur",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Punjab",
    },
  },
  {
    "@type": "City",
    name: "Panchkula",
    sameAs: "https://en.wikipedia.org/wiki/Panchkula",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Haryana",
    },
  },
  {
    "@type": "AdministrativeArea",
    name: "Punjab",
    sameAs: "https://en.wikipedia.org/wiki/Punjab,_India",
  },
  {
    "@type": "Country",
    name: "India",
    sameAs: "https://en.wikipedia.org/wiki/India",
  },
  {
    "@type": "AdministrativeArea",
    name: "Global",
  },
];

export const OPENING_HOURS_SPEC = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
];

export function buildLanguageAlternates(path = "") {
  const url = `${SITE_URL}${path}`;
  return {
    canonical: url,
    languages: {
      "en-IN": url,
      "en-US": url,
      "x-default": url,
    },
  };
}

