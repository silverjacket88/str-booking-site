/**
 * Settings for the social-media booking funnel at /stay.
 *
 * The code must also exist in OwnerRez (Settings -> Pricing -> Discounts).
 * The page asks OwnerRez whether the code really lowers the price for the
 * guest's exact cabin and dates, and only shows the offer when it does, so
 * peak dates you exclude in OwnerRez are never promised a discount here.
 */
export const stayOffer = {
  code: "SMOKIES10",
  percentOff: 10,
};

export const MAX_GROUP = 12; // largest cabin
/** Bigger groups take these two together: The WTH Cabin (12) and Chasing Sunset
 *  (8) are across the street from each other. First one is filled first. */
export const PAIR_IDS = ["361555", "480455"];
export const MAX_PARTY = 20;
/** Guest dropdowns on the homepage and the cabins list. */
export const guestChoices = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((n) => ({
  n,
  label: n > MAX_GROUP ? `${n} guests` : `${n}+ guests`,
}));
export const MAX_NIGHTS = 28;

/** Photos for the funnel, one per cabin. Never swap photos between cabins. */
export const stayPhotos: Record<string, { src: string; alt: string; line: string }> = {
  "361555": { src: "/stay/wth.jpg", alt: "Hot tub at sunrise at The WTH Cabin", line: "Amazing Mountain Views" },
  "411998": { src: "/stay/river.jpg", alt: "Take Me To The River Cabin above the water", line: "Private Waterfront" },
  "480455": { src: "/stay/sunset.jpg", alt: "The porch at sunset at Chasing Sunset Cabin", line: "Sunset Porch" },
};

/** The wording a guest agrees to before we may text them. Used on every waitlist form. */
export const smsConsentText =
  "Text me if these dates open. I agree to receive text messages from Alderford Homes Hospitality about this request. Message frequency varies. Message and data rates may apply. Reply HELP for help, STOP to opt out. Not required to book.";

/** GHL tags. Your workflows trigger on these, so rename them in both places. */
export const stayTags = {
  waitlist: "trip-waitlist",
  opened: "trip-opened",
  expired: "trip-expired",
  offerSaved: "trip-offer-saved",
  smsOk: "trip-sms-ok",
  phoneConflict: "trip-phone-conflict",
} as const;

/** GHL custom field keys (what GHL generates from the field names in quotes). */
export const stayFields = {
  dates: "trip_dates", // "Trip Dates"
  guests: "trip_guests", // "Trip Guests"
  cabins: "trip_cabins", // "Trip Cabins"
  link: "trip_link", // "Trip Link"
  photo: "trip_photo", // "Trip Photo" (email photo panel for exactly these cabins)
  key: "waitlist_key", // "Waitlist Key"
} as const;
