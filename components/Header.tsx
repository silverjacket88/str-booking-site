"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/config";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Owners arrive on /for-owners from a separately shared link, so the header
  // button points at the owner form there instead of guest booking.
  const onOwnerPage = pathname === "/for-owners";

  // The social-link booking funnel is a single-purpose page with its own header.
  if (pathname === "/stay") return null;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex flex-col items-center font-brand text-ink">
          <span className="text-lg font-bold uppercase tracking-[0.14em]">
            {siteConfig.name}
          </span>
          <span className="text-[10px] font-light uppercase tracking-[0.48em] text-forest-dark">
            - {siteConfig.brandTagline} -
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-brand text-xs font-normal uppercase tracking-[0.14em] transition-colors hover:text-forest ${
                  active ? "text-forest" : "text-forest-dark"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href={onOwnerPage ? siteConfig.ownerFunnelUrl : "/cabins"}
            target={onOwnerPage ? "_blank" : undefined}
            className={`rounded-full bg-forest px-5 py-2.5 font-brand text-xs font-bold uppercase tracking-[0.1em] text-cream shadow-[0_8px_20px_-8px_rgba(63,74,56,0.55)] transition-colors hover:bg-forest-dark ${
              onOwnerPage ? "inline-block whitespace-nowrap" : ""
            }`}
          >
            {onOwnerPage ? "Free Review" : "Book Your Escape"}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none">
              <path d="M0 1H18M0 7H18M0 13H18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-line/70 bg-cream md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-cream-dark"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={onOwnerPage ? siteConfig.ownerFunnelUrl : "/cabins"}
              target={onOwnerPage ? "_blank" : undefined}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-forest px-5 py-3 text-center font-brand text-xs font-bold uppercase tracking-[0.1em] text-cream"
            >
              {onOwnerPage ? "Free Review" : "Book Your Escape"} →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
