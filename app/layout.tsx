import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { nav, site } from "@/content/site";
import { SpeedInsights } from "@vercel/speed-insights/next";

const serif = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600", "700"], display: "swap" });
const sans = DM_Sans({ variable: "--font-dmsans", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, locale: "en_GB", images: ["/images/hero-slide-1.jpg"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#F7F2EA", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header items={nav.items} book={nav.book} />
        <ViewTransition default="page-swap">
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        </ViewTransition>
        <Footer />
        <BackToTop />
        <SpeedInsights />
      </body>
    </html>
  );
}
