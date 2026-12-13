"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDE_MS = 7000;

// River cabin drone view always opens; the rest alternate between the three cabins.
const slides = [
  { src: "/for-owners/drone.jpg", position: "50% 38%" },
  { src: "/for-owners/firepit.jpg", position: "50% 60%" },
  { src: "/for-owners/dawnchair.jpg", position: "50% 45%" },
  { src: "/for-owners/dronegreen.jpg", position: "50% 100%" },
  { src: "/for-owners/night.jpg", position: "50% 45%" },
  { src: "/for-owners/swing.jpg", position: "50% 70%" },
  { src: "/for-owners/riverdeck.jpg", position: "50% 60%" },
  { src: "/for-owners/table.jpg", position: "50% 60%" },
];

export default function OwnerHeroSlides() {
  // `step` only ever grows, so photos already fetched stay mounted and the
  // next one is requested a full slide before it is needed.
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => s + 1), SLIDE_MS);
    return () => clearInterval(id);
  }, [paused]);

  const current = step % slides.length;

  return (
    <>
      <div className="relative h-[310px] overflow-hidden md:absolute md:inset-0 md:h-auto">
        {slides.map((slide, i) =>
          i <= step + 1 ? (
            <Image
              key={slide.src}
              src={slide.src}
              alt={
                i === 0
                  ? "Drone view of Take Me To The River Cabin beside the Little Pigeon River in autumn"
                  : ""
              }
              fill
              sizes="100vw"
              preload={i === 0}
              style={{ objectPosition: slide.position }}
              className={`object-cover saturate-[0.85] transition-opacity duration-[2000ms] ease-in-out ${
                i === current ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : null,
        )}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(270deg,rgba(16,20,14,0.9)_0%,rgba(16,20,14,0.78)_38%,rgba(16,20,14,0.12)_68%,rgba(16,20,14,0)_100%)] md:block md:max-lg:bg-[rgba(16,20,14,0.66)] md:max-lg:bg-none"
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="absolute left-6 top-[246px] z-10 min-h-11 rounded-full border border-cream/50 bg-[rgba(16,20,14,0.72)] px-4.5 text-sm text-cream hover:bg-[rgba(16,20,14,0.9)] motion-reduce:hidden md:bottom-6 md:top-auto"
      >
        {paused ? "Play photos" : "Pause photos"}
      </button>
    </>
  );
}
