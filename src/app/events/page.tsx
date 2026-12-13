import type { Metadata } from "next";
import { EventsBoard } from "@/components/EventsBoard";
import { OG_IMAGE } from "@/lib/media";

const description =
  "Upcoming Australian shooting competitions, gun shows, swap meets, hunting and outdoor expos, club open days and training. Submit an event for the national calendar.";

export const metadata: Metadata = {
  title: "Events",
  description,
  openGraph: {
    title: "Events · Hunting Australia",
    description,
    url: "/events",
    siteName: "Hunting Australia",
    locale: "en_AU",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events · Hunting Australia",
    description,
    images: [OG_IMAGE.url],
  },
};

export default function EventsPage() {
  return <EventsBoard />;
}
