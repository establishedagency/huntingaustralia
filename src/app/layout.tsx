import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { OG_IMAGE } from "@/lib/media";
import "./globals.css";

const display = localFont({
  src: "../fonts/BigShouldersDisplay-latin.woff2",
  weight: "700 800",
  display: "swap",
  variable: "--font-display",
});

const body = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huntingaustralia.com.au"),
  title: {
    default: "Hunting Australia",
    template: "%s · Hunting Australia",
  },
  description:
    "A field guide to licences, seasons, species, public land and cartridges for hunting in Australia. Rules change — confirm with the state authority before you go.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Hunting Australia",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
