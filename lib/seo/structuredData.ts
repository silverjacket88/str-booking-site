import { siteConfig } from "@/lib/config";
import { propertyPhotos } from "@/lib/data/propertyPhotos";
import { market } from "@/lib/data/market";
import { BlogPost, Property } from "@/lib/types";

// All structured data here is built directly from siteConfig / lib/data -
// the same real facts (prices, ratings, review counts, amenities) already
// rendered on the page - never invented. Street address is intentionally
// omitted site-wide (city/region only): the site only reveals the exact
// address after booking, and structured data should match what the page
// actually discloses.

function avgRating(properties: Property[]) {
  return properties.reduce((sum, p) => sum + p.rating, 0) / properties.length;
}

function totalReviews(properties: Property[]) {
  return properties.reduce((sum, p) => sum + p.reviewCount, 0);
}

function priceRange(properties: Property[]) {
  const prices = properties.map((p) => p.basePrice);
  return `$${Math.min(...prices)}-$${Math.max(...prices)}`;
}

export function organizationJsonLd(properties: Property[]) {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.supportPhoneDisplay,
    email: siteConfig.supportEmail,
    priceRange: priceRange(properties),
    address: {
      "@type": "PostalAddress",
      addressLocality: market.name,
      addressRegion: market.state,
      addressCountry: "US",
    },
    areaServed: market.towns.map((town) => ({
      "@type": "City",
      name: town,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: Number(avgRating(properties).toFixed(2)),
      reviewCount: totalReviews(properties),
      bestRating: 5,
    },
    makesOffer: properties.map((p) => ({
      "@type": "Offer",
      name: p.name,
      url: `${siteConfig.url}/cabins/${p.slug}`,
      price: p.basePrice,
      priceCurrency: "USD",
    })),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": `${siteConfig.url}/#business` },
  };
}

export function propertyJsonLd(property: Property) {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteConfig.url}/cabins/${property.slug}/#business`,
    name: property.name,
    description: property.description.join(" "),
    url: `${siteConfig.url}/cabins/${property.slug}`,
    image: propertyPhotos[property.slug].map((photo) => photo.src),
    telephone: siteConfig.supportPhoneDisplay,
    priceRange: `$${property.basePrice}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: property.city,
      addressRegion: property.state,
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: property.rating,
      reviewCount: property.reviewCount,
      bestRating: 5,
    },
    amenityFeature: property.amenities.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a,
      value: true,
    })),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Bedrooms", value: property.bedrooms },
      { "@type": "PropertyValue", name: "Bathrooms", value: property.baths },
      { "@type": "PropertyValue", name: "Max Guests", value: property.maxGuests },
    ],
    checkinTime: property.checkInTime,
    checkoutTime: property.checkOutTime,
    isAccessibleForFree: false,
    petsAllowed: property.petsAllowed,
  };
}

export function blogPostingJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}/blog/${post.slug}/#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: `${siteConfig.url}/blog/${post.slug}`,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@id": `${siteConfig.url}/#business` },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };
}

export function blogFaqJsonLd(post: BlogPost) {
  const questions = post.body
    .filter((block): block is Extract<typeof block, { kind: "qa" }> => block.kind === "qa")
    .flatMap((block) => block.items);

  if (questions.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
