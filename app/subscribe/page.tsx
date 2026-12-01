import type { Metadata } from "next";
import Image from "next/image";
import { DM_Serif_Display, Work_Sans } from "next/font/google";
import NewsletterSignup from "@/components/NewsletterSignup";
import TypedLine from "@/components/TypedLine";
import { properties } from "@/lib/data/properties";

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-dm-serif",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
});

export const metadata: Metadata = {
  title: "Join Our Smokies Insider List",
  description:
    "Get promotional rates, seasonal deals, and local Smoky Mountains events straight to your inbox.",
  alternates: { canonical: "/subscribe" },
};

// Regenerate daily so the photo rotates daily and the design catches each
// new month promptly.
export const revalidate = 86400;

function dayOfYear(d: Date) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86400000);
}

type Photo = { src: string; alt: string; name: string };

const STAMP_LINES = [
  "Good stuff only. No spam.",
  "No fluff. No spam. Just the good stuff.",
  "Real deals. No noise.",
  "Worth your inbox. Nothing else.",
  "Just the good stuff. No exceptions.",
  "Insider tips. Zero spam.",
];

export default function SubscribePage() {
  const now = new Date();
  const today = dayOfYear(now);
  const photos: Photo[] = properties.map((p) => ({
    src: p.images[today % p.images.length],
    alt: p.name,
    name: p.name,
  }));

  // Alternate the whole card design month to month: even months (Jan, Mar, ...)
  // get the dark "elegant serif" card, odd months get the light "warm minimal" one.
  const useElegant = now.getMonth() % 2 === 0;

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-xl px-6">
        {useElegant ? <ElegantSerifCard photos={photos} /> : <WarmMinimalCard photos={photos} />}
      </div>
    </section>
  );
}

function ElegantSerifCard({ photos }: { photos: Photo[] }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-forest p-6 text-center text-cream shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] md:p-10">
      <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl">
        {photos.map((photo) => (
          <div key={photo.alt} className="relative aspect-square">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 640px) 200px, 33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-cream/80">
        Alderford Homes - Smoky Mountains, TN
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">
        Want first dibs on <em className="text-cream/80 not-italic italic">Smoky Mountain</em> deals?
      </h1>

      <p className="mt-6 font-display text-xl font-semibold tracking-wide text-cream uppercase">
        <TypedLine lines={STAMP_LINES} />
      </p>
      <p className="mt-2 text-base text-cream/80">
        Hear about promotional rates, seasonal deals, and local events in the Smokies.
      </p>

      <div className="mt-8 flex justify-center">
        <NewsletterSignup variant="dark" />
      </div>

      <p className="mt-4 text-xs text-cream/70">No spam - ever. Unsubscribe anytime.</p>
    </div>
  );
}

function WarmMinimalCard({ photos }: { photos: Photo[] }) {
  return (
    <div
      className={`${dmSerif.variable} ${workSans.variable} rounded-[20px] border border-line bg-paper p-10 text-center shadow-[0_16px_40px_-20px_rgba(38,36,31,0.18)]`}
      style={{ fontFamily: "var(--font-work-sans)" }}
    >
      <p className="text-[11px] font-semibold tracking-[0.16em] text-forest-light uppercase">
        Alderford Homes - Smoky Mountains, TN
      </p>
      <h1
        className="mt-4 text-3xl text-ink italic"
        style={{ fontFamily: "var(--font-dm-serif)" }}
      >
        Want first dibs on Smoky Mountain deals?
      </h1>

      <p className="mt-5 inline-block border-b-2 border-gold pb-1 text-base font-semibold tracking-wide text-forest uppercase">
        <TypedLine lines={STAMP_LINES} />
      </p>
      <p className="mt-2 text-sm text-ink-soft">
        Hear about promotional rates, seasonal deals, and local events in the Smokies.
      </p>

      <div className="mt-8 rounded-2xl bg-forest-dark p-3 shadow-[0_14px_34px_-16px_rgba(38,36,31,0.4)]">
        <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl">
          {photos.map((photo) => (
            <div key={photo.alt} className="flex flex-col items-center gap-2">
              <div className="relative aspect-square w-full">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 640px) 160px, 33vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] text-cream/70">{photo.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <NewsletterSignup />
      </div>

      <p className="mt-4 text-xs text-ink-soft/70">No spam - ever. Unsubscribe anytime.</p>
    </div>
  );
}
