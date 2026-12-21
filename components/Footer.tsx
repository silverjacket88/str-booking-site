"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { properties } from "@/lib/data/properties";
import NewsletterSignup from "@/components/NewsletterSignup";

export default function Footer() {
  const pathname = usePathname();
  const hideNewsletterBox = pathname === "/subscribe" || pathname === "/for-owners";

  if (pathname === "/stay") return null; // funnel has its own small footer

  return (
    <footer className="border-t border-line/70 bg-cream-dark">
      <div className="mx-auto max-w-7xl px-6 py-14">
        {!hideNewsletterBox && (
          <div className="flex flex-col gap-4 rounded-2xl border border-line bg-paper p-8 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.15)] md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-display text-xl tracking-tight text-ink">
                Hear about promotional rates, seasonal deals &amp; local events
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                Good stuff only. No spam. Deals, dates, and what&apos;s happening around the Smokies.
              </p>
            </div>
            <div className="md:w-auto">
              <NewsletterSignup />
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-lg tracking-tight text-ink">{siteConfig.name}</p>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">{siteConfig.description}</p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Our cabins
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {properties.map((p) => (
                <li key={p.id}>
                  <Link href={`/cabins/${p.slug}`} className="text-ink-soft hover:text-forest">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/cabins" className="text-ink-soft hover:text-forest">
                  View all cabins
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Company
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-ink-soft hover:text-forest">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-ink-soft hover:text-forest">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-ink-soft hover:text-forest">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/for-owners" className="text-ink-soft hover:text-forest">
                  Property Owners
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ink-soft hover:text-forest">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              <li>{siteConfig.supportPhoneDisplay}</li>
              <li>
                <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-forest">
                  {siteConfig.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy" className="hover:text-forest">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-forest">
              Terms &amp; Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
