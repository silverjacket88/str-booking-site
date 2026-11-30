import { siteConfig } from "@/lib/config";

const slides: { src: string; alt: string }[] = [
  {
    src: "/owner-deck/slide-01.jpg",
    alt: "Alderford Homes Hospitality - co-hosting overview, Smoky Mountains, Tennessee",
  },
  {
    src: "/owner-deck/slide-02.png",
    alt: "01 - Owner onboarding: six steps from handshake to first guest",
  },
  {
    src: "/owner-deck/slide-03.png",
    alt: "02 - The guest journey: white-glove from booking to long after checkout",
  },
  {
    src: "/owner-deck/slide-04.png",
    alt: "03 - Guest screening and arrival: agreements, deposits, and check-in timing",
  },
  {
    src: "/owner-deck/slide-05.jpg",
    alt: "04 - Gap nights: turning short gaps between stays into extra bookings",
  },
  {
    src: "/owner-deck/slide-06.png",
    alt: "05 - Gap tracker: every gap, every cabin, tracked daily",
  },
  {
    src: "/owner-deck/slide-07.jpg",
    alt: "06 - Weekly ADR report: every booking, every rate, reported weekly",
  },
  {
    src: "/owner-deck/slide-08.png",
    alt: "06 - Weekly ADR report: the same depth, for every cabin",
  },
  {
    src: "/owner-deck/slide-09.jpg",
    alt: "Proof of performance: top-ranked on Airbnb and VRBO",
  },
  {
    src: "/owner-deck/slide-10.png",
    alt: "07 - Partnership and investment: simple, transparent terms",
  },
];

export default function OwnerDeckPage() {
  return (
    <div className="bg-cream-dark/40 py-10">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex flex-col gap-6">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              className="overflow-hidden rounded-lg border border-line bg-paper shadow-[0_8px_24px_-16px_rgba(0,0,0,0.25)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                width={1920}
                height={1080}
                className="h-auto w-full"
                loading={i < 2 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-lg border border-line bg-paper p-8 text-center">
          <h2 className="font-display text-2xl tracking-tight text-ink">
            Ready to talk it through?
          </h2>
          <p className="mt-2 text-sm text-ink-soft">
            Call or text {siteConfig.supportPhoneDisplay}, or email{" "}
            <a href={`mailto:${siteConfig.ownerEmail}`} className="text-forest hover:underline">
              {siteConfig.ownerEmail}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
