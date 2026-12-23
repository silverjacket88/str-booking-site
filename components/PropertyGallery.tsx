"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { PhotoGroup, PropertyPhoto } from "@/lib/types";

const GROUPS: { key: PhotoGroup; title: string }[] = [
  { key: "outside", title: "Outside and views" },
  { key: "living", title: "Living, kitchen and dining" },
  { key: "bedrooms", title: "Bedrooms and bathrooms" },
  { key: "games", title: "Game room" },
];

export default function PropertyGallery({
  photos,
  name,
}: {
  photos: PropertyPhoto[];
  name: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div>
      <div className="grid grid-cols-4 grid-rows-1 gap-2 overflow-hidden rounded-lg sm:grid-rows-2">
        <div className="relative col-span-4 row-span-1 aspect-[16/9] sm:col-span-2 sm:row-span-2 sm:aspect-auto">
          <Image
            src={photos[0].src}
            alt={photos[0].alt}
            fill
            priority
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        {photos.slice(1, 5).map((photo) => (
          <div key={photo.src} className="relative hidden aspect-square sm:block">
            <Image src={photo.src} alt={photo.alt} fill sizes="25vw" className="object-cover" />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium text-ink hover:border-forest"
      >
        Show all {photos.length} photos
      </button>

      {/* Always in the page so search engines can read the photos and their
          descriptions. Hidden lazy images don't download until it opens. */}
      <div
        hidden={!open}
        className="fixed inset-0 z-[60] overflow-y-auto bg-ink/95 p-6"
        role="dialog"
        aria-modal="true"
        aria-label={`${name} photos`}
      >
        <div className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="sticky top-0 z-10 mb-4 rounded-full bg-cream px-4 py-2 text-xs font-medium text-ink"
          >
            Close
          </button>
          {GROUPS.map((group) => {
            const groupPhotos = photos.filter((photo) => photo.group === group.key);
            if (groupPhotos.length === 0) return null;
            return (
              <section key={group.key} className="mb-10">
                <h2 className="mb-3 font-display text-2xl tracking-tight text-cream">
                  {group.title}
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {groupPhotos.map((photo) => (
                    <div
                      key={photo.src}
                      className="relative aspect-[3/2] w-full overflow-hidden rounded-xl"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 640px) 440px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
