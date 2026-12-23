import { unstable_cache } from "next/cache";
import { properties } from "@/lib/data/properties";
import { Property } from "@/lib/types";

/**
 * Keeps each cabin's rating and review count current without anyone
 * retyping them. OwnerRez's reviews API needs a paid add-on this account
 * doesn't have, so this reads the totals each cabin's own OwnerRez hosted
 * site already publishes for search engines (VacationRental JSON-LD).
 *
 * If a hosted site is ever shut down or redirected, replace this source -
 * until then that cabin quietly falls back to the saved numbers in
 * lib/data/properties.ts.
 */
const REVIEW_SOURCES: Record<string, string> = {
  "411998": "https://www.takemetotheriver.us/",
  "480455": "https://www.chasingsunsetcabin.com/",
  "361555": "https://www.thewthcabin.com/",
};

const ONE_DAY_SECONDS = 86400;

export interface ReviewStats {
  rating: number;
  reviewCount: number;
}

export function parseReviewStats(html: string, propertyId: string): ReviewStats | null {
  const scripts = html.matchAll(
    /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g
  );
  for (const [, json] of scripts) {
    try {
      const data = JSON.parse(json);
      // The identifier check guards against reading another cabin's totals.
      if (data?.["@type"] !== "VacationRental" || data.identifier !== `ORP${propertyId}`) continue;
      const rating = Number(data.aggregateRating?.ratingValue);
      const reviewCount = Number(data.aggregateRating?.reviewCount);
      if (rating >= 1 && rating <= 5 && Number.isInteger(reviewCount) && reviewCount > 0) {
        return { rating, reviewCount };
      }
    } catch {
      // Not valid JSON - keep looking.
    }
  }
  return null;
}

// Throws on failure so a bad read is never cached for the day.
const fetchReviewStats = unstable_cache(
  async (propertyId: string): Promise<ReviewStats> => {
    const res = await fetch(REVIEW_SOURCES[propertyId], {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const stats = parseReviewStats(await res.text(), propertyId);
    if (!stats) throw new Error("no review totals found");
    return stats;
  },
  ["cabin-review-stats"],
  { revalidate: ONE_DAY_SECONDS }
);

/** All cabins, with live review totals (saved totals for any that can't be read). */
export async function getPropertiesWithReviews(): Promise<Property[]> {
  return Promise.all(
    properties.map(async (property) => {
      if (!REVIEW_SOURCES[property.id]) return property;
      try {
        return { ...property, ...(await fetchReviewStats(property.id)) };
      } catch (error) {
        console.error(`Review totals unavailable for ${property.name}, using saved numbers:`, error);
        return property;
      }
    })
  );
}
