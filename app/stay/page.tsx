import type { Metadata } from "next";
import StayFunnel from "@/components/StayFunnel";
import { siteConfig } from "@/lib/config";
import { MAX_PARTY } from "@/lib/stay/config";
import { parseTrip } from "@/lib/stay/trip";

const title = "Check your dates at 3 Smoky Mountain cabins";
const description =
  "Pick your dates and see which of our Sevierville cabins are open right now. Book direct with the people who run them.";

// This is the link that gets posted on social, so it carries its own preview.
export const metadata: Metadata = {
  title: "Smoky's Finest Three", // browser tab; the social preview keeps `title`
  description,
  alternates: { canonical: "/stay" },
  openGraph: {
    type: "website",
    url: "/stay",
    siteName: siteConfig.name,
    title,
    description,
    locale: "en_US",
    images: [{ url: "/stay/dawn.jpg", width: 1600, height: 1067 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/stay/dawn.jpg"],
  },
};

type Params = { [key: string]: string | string[] | undefined };
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function StayPage({ searchParams }: { searchParams: Promise<Params> }) {
  const q = await searchParams;
  const guests = Number(first(q.guests)) || 4;
  return (
    <StayFunnel
      initialTrip={parseTrip(first(q.in), first(q.out), guests, MAX_PARTY)}
      source={first(q.src) ?? "direct"}
    />
  );
}
