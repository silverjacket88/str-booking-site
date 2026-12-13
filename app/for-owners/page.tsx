import type { Metadata } from "next";
import Image from "next/image";
import OwnerChat, { type ChatItem } from "@/components/OwnerChat";
import OwnerHeroSlides from "@/components/OwnerHeroSlides";
import { siteConfig } from "@/lib/config";
import { market } from "@/lib/data/market";

const title = "Cabin Co-Hosting for Property Owners";
const description = `You bought a cabin, not a night shift. Local co-hosting in ${market.name}, ${market.state}: guest messages, pricing, turnovers and repairs, handled.`;

// This link gets shared on its own (Facebook groups, marketing), so it needs
// its own preview image and text rather than the guest-facing site defaults.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/for-owners" },
  openGraph: {
    type: "website",
    url: "/for-owners",
    siteName: siteConfig.name,
    title: "You bought a cabin, not a night shift.",
    description,
    locale: "en_US",
    images: [{ url: "/for-owners/drone.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "You bought a cabin, not a night shift.",
    description,
    images: ["/for-owners/drone.jpg"],
  },
};

const beforeChat: ChatItem[] = [
  { time: "Saturday 2:07 AM" },
  { from: "guest", messages: ["Hi, where can I find the wifi password?"] },
  { time: "2:26 AM" },
  { from: "guest", messages: ["Hello? Is anyone there?"] },
  { from: "owner", messages: ["Sorry, I was asleep. Let me look for it."] },
  { time: "2:41 AM" },
  { from: "owner", messages: ["Found it. It’s on the card by the router."] },
  { from: "guest", messages: ["Thanks. Also, the hot tub is cold."] },
  {
    from: "owner",
    messages: ["I’m three hours away. I’ll try to find someone in the morning."],
  },
  { time: "Saturday 6:15 PM" },
  {
    from: "guest",
    messages: ["Still no hot tub. It’s why we booked this place.", "Can we get a refund?"],
  },
  { from: "owner", messages: ["I understand. I’m so sorry."] },
];

const afterChat: ChatItem[] = [
  { time: "Saturday 2:07 AM" },
  { from: "guest", messages: ["Hi, where can I find the wifi password?"] },
  { time: "2:09 AM" },
  {
    from: "team",
    messages: [
      "Hi Sarah, thanks for reaching out! We sent you a welcome guidebook a few days before your arrival. It has all the cabin’s info, including the wifi.",
      "For your convenience, here it is again.",
    ],
    guidebook: true,
  },
  {
    from: "guest",
    messages: ["Found it, thank you! That was fast.", "One more thing, the hot tub is cold."],
  },
  {
    from: "team",
    messages: ["Thanks for telling us. Our local technician will come by in the morning."],
  },
  { time: "Saturday 11:20 AM" },
  {
    from: "team",
    messages: ["The hot tub is fixed and heating up now. It’ll be ready tonight."],
  },
  { time: "Saturday 6:15 PM" },
  { from: "guest", messages: ["It’s perfect. We’re already planning our next stay."] },
];

const stories = [
  {
    label: "BEFORE",
    dark: true,
    image: "/for-owners/owner-before.jpg",
    alt: "An exhausted man sitting on his bed at night with his hand over his face",
    caption: "Photo of a model. David Miller is a made-up owner.",
    heading: "David Miller is a frustrated property owner.",
    body: "He has a full-time job, a cabin three hours away, and a phone that keeps waking him up.",
    points: [
      ["Messages", "Guests text at 2 AM, at dinner and during meetings."],
      ["Repairs", "Something breaks, and he can’t be there."],
      ["Cleaning", "He chases cleaners between every stay."],
      ["Pricing", "Nights sit empty while he guesses at rates."],
      ["Reviews", "One bad weekend can cost him his rating."],
    ],
    chat: beforeChat,
  },
  {
    label: "AFTER",
    dark: false,
    image: "/for-owners/owner-after.jpg",
    alt: "The same man sound asleep on his pillow",
    caption: "Same model. David is sleeping through the night.",
    heading: "David is sound asleep.",
    body: "He handed his cabin to Alderford Homes. His guest still texts at 2:07 AM, but now we’re the ones who answer.",
    points: [
      ["Messages", "Guests get a guidebook before they arrive, and replies day and night."],
      ["Repairs", "We send local help, with no markup."],
      ["Cleaning", "We schedule and check every turnover."],
      ["Pricing", "We adjust rates and work to fill the gaps."],
      ["Reviews", "We fix problems while guests are still there."],
    ],
    chat: afterChat,
  },
];

const homes = [
  {
    name: "Take Me To The River",
    stat: "Airbnb Luxe",
    detail: "Airbnb’s vetted collection of extraordinary homes. Rated 10 out of 10 on Vrbo.",
    image: "/for-owners/river.jpg",
    alt: "River cabin on timber piers above the Little Pigeon River",
  },
  {
    name: "Chasing Sunset",
    stat: "Top 1%",
    detail: "Of all homes on Airbnb. Rated 5.0 there, and 10 out of 10 on Vrbo.",
    image: "/for-owners/firepit.jpg",
    alt: "Adirondack chairs around a fire pit below a cabin strung with lights",
  },
  {
    name: "The WTH Cabin",
    stat: "Top 10%",
    detail: "Of all homes on Airbnb. Rated 4.96 there, and 10 out of 10 on Vrbo.",
    image: "/for-owners/hottub.jpg",
    alt: "Hot tub on a deck facing autumn mountains",
  },
];

const wrap = "mx-auto max-w-[1232px] px-6";

function ReviewButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={siteConfig.ownerFunnelUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center rounded-full bg-cream px-7 text-[15px] font-medium text-forest-dark shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)] hover:bg-cream-dark ${className}`}
    >
      Request my free review
    </a>
  );
}

export default function ForOwnersPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-[#1d231b] md:flex md:min-h-[720px] md:items-center">
        <OwnerHeroSlides />
        <div
          className={`${wrap} relative flex w-full justify-end pb-13 pt-9 md:pointer-events-none md:py-20`}
        >
          <div className="w-full max-w-[560px] md:pointer-events-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream">
              Cabin co-hosting in Sevier County, TN
            </p>
            <h1 className="mt-4.5 text-balance font-display text-[clamp(42px,5.4vw,78px)] leading-[1.03] text-cream">
              You bought a cabin, not a night shift.
            </h1>
            <p className="mt-6 max-w-[44ch] text-[19px] leading-[1.6] text-[#eee8d9]">
              The messages, the pricing, the turnovers, the repairs. Hand them to a local team that
              runs your home to the same standard as its own.
            </p>
            <div className="mt-8.5 flex flex-wrap items-center gap-x-7 gap-y-3">
              <ReviewButton />
              <a
                href="tel:+18652146377"
                className="py-3 text-[15px] text-cream underline underline-offset-4 hover:text-cream-dark"
              >
                or call {siteConfig.supportPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-20 pt-22`}>
        <h2 className="max-w-[20ch] text-balance font-display text-[clamp(34px,4.2vw,56px)] leading-[1.08]">
          One cabin. Two ways to run it.
        </h2>
        <p className="mt-4.5 max-w-[64ch] text-lg text-ink-soft">
          The same guest sends the same texts. The difference is who answers.
        </p>
      </section>

      {stories.map((s) => {
        const soft = s.dark ? "text-[#d5cfbf]" : "text-ink-soft";
        return (
          <section
            key={s.label}
            className={s.dark ? "bg-[#232a24] text-cream" : "bg-cream-dark text-ink"}
          >
            <div
              className={`${wrap} grid items-center gap-11 pb-24 pt-22 min-[981px]:grid-cols-[minmax(0,1fr)_minmax(0,520px)] min-[981px]:gap-16`}
            >
              <div className="min-w-0">
                <h2 className="mb-3.5 font-display text-[22px] font-medium leading-[1.2] !tracking-[0.08em]">
                  {s.label}
                </h2>
                <figure className="max-w-[400px]">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    width={800}
                    height={600}
                    sizes="400px"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  <figcaption className={`mt-3 text-sm leading-[1.6] ${soft}`}>
                    {s.caption}
                  </figcaption>
                </figure>
                <h3 className="mt-6.5 text-balance font-display text-[clamp(26px,2.3vw,32px)] leading-[1.15]">
                  {s.heading}
                </h3>
                <p className={`mt-3.5 max-w-[52ch] text-[17px] leading-[1.6] ${soft}`}>{s.body}</p>
                <dl className="mt-6.5 max-w-[540px]">
                  {s.points.map(([term, text]) => (
                    <div
                      key={term}
                      className={`grid grid-cols-[104px_minmax(0,1fr)] gap-4.5 border-t py-[11px] leading-[1.6] ${
                        s.dark ? "border-[#465045]" : "border-[#d3c6a8]"
                      }`}
                    >
                      <dt className="font-semibold">{term}</dt>
                      <dd className={soft}>{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <OwnerChat items={s.chat} />
            </div>
          </section>
        );
      })}

      <section className="bg-forest-dark text-cream">
        <div
          className={`${wrap} grid items-center gap-x-18 gap-y-10 py-24 md:grid-cols-2`}
        >
          <h2 className="text-balance font-display text-[clamp(32px,3.8vw,50px)] leading-[1.1]">
            Already have a manager? Maybe the trouble is the silence.
          </h2>
          <p className="text-lg leading-[1.6] text-[#eee8d9]">
            We send a weekly report with every booking and every rate. Your booking revenue lands in
            your account, not ours. And because we keep the number of homes small, the person you
            text has been inside yours.
          </p>
        </div>
      </section>

      <section className="bg-cream-dark">
        <div className={`${wrap} py-24`}>
          <div className="mb-11 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <h2 className="text-balance font-display text-[clamp(32px,3.8vw,50px)] leading-[1.1]">
              The homes we run today.
            </h2>
            <p className="max-w-[40ch] leading-[1.6] text-ink-soft">
              Airbnb Superhost. Five years hosting, 232 guest reviews and a 4.97 host rating.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {homes.map((h) => (
              <article
                key={h.name}
                className="overflow-hidden rounded-lg border border-line bg-paper"
              >
                <Image
                  src={h.image}
                  alt={h.alt}
                  width={1200}
                  height={800}
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="aspect-[4/3] w-full object-cover saturate-[0.82]"
                />
                <div className="px-6 pb-6.5 pt-5.5">
                  <p className="text-[15px] text-ink-soft">{h.name}</p>
                  <h3 className="mt-1.5 font-display text-[34px] leading-[1.1]">{h.stat}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{h.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-dark">
        <Image
          src="/for-owners/sunrise.jpg"
          alt="Sunrise over the Smoky Mountains"
          fill
          sizes="100vw"
          className="object-cover saturate-[0.8]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(20,24,22,0.5)]" />
        <div className={`${wrap} relative py-[130px] text-center text-cream`}>
          <h2 className="font-display text-[clamp(40px,5.6vw,76px)] leading-[1.05]">
            Sleep through it.
          </h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-[1.6]">
            Tell us about your cabin. We&apos;ll take a close look, then call you personally with
            what we&apos;d do differently.
          </p>
          <ReviewButton className="mt-8" />
          <p className="mt-5 text-[15px]">
            Or email{" "}
            <a
              href={`mailto:${siteConfig.ownerEmail}`}
              className="underline underline-offset-4 hover:text-cream-dark"
            >
              {siteConfig.ownerEmail}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
