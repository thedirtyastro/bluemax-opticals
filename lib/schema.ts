import { business, siteUrl } from "./constants";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Optician",
    name: business.name,
    image: `${siteUrl}/opengraph-image.jpg`,
    "@id": siteUrl,
    url: siteUrl,
    telephone: business.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}`,
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560066",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: 30,
    },
    areaServed: business.serviceArea.join(", "),
    sameAs: [] as string[],
  };
}
