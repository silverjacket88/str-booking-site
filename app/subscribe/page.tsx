import type { Metadata } from "next";
import Image from "next/image";
import NewsletterSignup from "@/components/NewsletterSignup";
import { properties } from "@/lib/data/properties";

export const metadata: Metadata = {
  title: "Join Our Smokies Insider List",
  description:
    "Get promotional rates, seasonal deals, and local Smoky Mountains events straight to your inbox.",
  alternates: { canonical: "/subscribe" },
};

// Regenerate once a day so the photo picked per cabin rotates daily.
export const revalidate = 86400;

function dayOfYear(d: Date) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86400000);
}

export default function SubscribePage() {
  const today = dayOfYear(new Date());

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-xl px-6">
        <div className="overflow-hidden rounded-3xl bg-forest p-6 text-center text-cream shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] md:p-10">
          <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-xl">
            {properties.map((p) => (
              <div key={p.id} className="relative aspect-square">
                <Image
                  src={p.images[today % p.images.length]}
                  alt={p.name}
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
            Want first dibs on Smoky Mountain deals?
          </h1>
          <p className="mt-4 text-lg text-cream/90">
            Good stuff only, no spam - deals, dates, and what&apos;s happening around the Smokies.
          </p>

          <div className="mt-8 flex justify-center">
            <NewsletterSignup variant="dark" />
          </div>

          <p className="mt-4 text-xs text-cream/70">
            No spam, ever - unsubscribe anytime.
          </p>

          <div className="relative mt-6 h-10 overflow-hidden" aria-hidden="true">
            <div className="walking-bear absolute bottom-0 text-3xl">
              <span className="walking-bear-bob inline-block">🐻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
