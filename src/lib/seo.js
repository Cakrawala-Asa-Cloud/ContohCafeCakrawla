import { site } from "@/config/site";

/**
 * Structured data (JSON-LD) disusun dari satu sumber konfigurasi.
 * SEO component memperbarui tag statis di index.html agar tidak duplikat.
 */
export function buildStructuredData() {
  const { address, contact } = site;
  const id = `${site.url}#cafe`;
  const websiteId = `${site.url}#website`;
  const webpageId = `${site.url}#webpage`;

  const openingHours = [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "07:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "07:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "22:00",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CafeOrCoffeeShop",
        "@id": id,
        name: site.name,
        description: site.description,
        url: site.url,
        telephone: site.contact.phone,
        email: contact.email,
        priceRange: "Rp 20.000 - Rp 60.000",
        currenciesAccepted: "IDR",
        paymentAccepted: "Cash, QRIS, Debit, Credit Card",
        servesCuisine: ["Coffee", "Pastry", "Brunch"],
        image: site.ogImage,
        acceptsReservations: "True",
        hasMenu: `${site.url}#menu`,
        smokingAllowed: false,
        address: {
          "@type": "PostalAddress",
          streetAddress: address.street,
          addressLocality: address.city,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: address.geo.lat,
          longitude: address.geo.lng,
        },
        openingHoursSpecification: openingHours,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: 4.9,
          reviewCount: 1200,
          bestRating: 5,
          worstRating: 1,
        },
        sameAs: [contact.instagram],
        creator: {
          "@type": "Organization",
          name: site.demo.agency,
          url: site.demo.url,
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        inLanguage: site.language,
        publisher: { "@id": id },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: site.url,
        name: "Kopi Cakrawala — Specialty Coffee & Slow Mornings di Tasikmalaya",
        description: site.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": id },
        primaryImageOfPage: site.ogImage,
        inLanguage: site.language,
      },
    ],
  };
}

/** Meta dasar yang dipakai <Seo /> dan dokumentasi. */
export function buildMeta() {
  return {
    title: "Kopi Cakrawala — Specialty Coffee & Slow Mornings di Tasikmalaya",
    description: site.description,
    canonical: site.url,
    ogImage: site.ogImage,
    themeColor: site.themeColor,
  };
}
