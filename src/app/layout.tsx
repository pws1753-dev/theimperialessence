import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { LanguageProvider } from "@/context/LanguageContext";
import { InquiryModalProvider } from "@/context/InquiryModalContext";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Imperial Essence Trading LLC | Luxury Perfumery, Beauty & Duty Free Distribution Dubai",
    template: "%s | Imperial Essence Trading LLC",
  },
  description: "Dubai-based wholesale and distribution gateway drawing on over 40 years of family legacy in luxury perfumery, niche fragrances, cosmetics, skincare, travel sets, and European T1 & T2 sourcing.",
  alternates: { canonical: site.url },
  openGraph: {
    title: "Imperial Essence Trading LLC | Luxury Wholesale & Duty Free Distribution",
    description: "Dubai-based wholesale and distribution gateway drawing on over 40 years of family legacy in luxury perfumery, niche fragrances, cosmetics, skincare, travel sets, and European T1 & T2 sourcing.",
    url: site.url,
    siteName: site.name,
    images: [{ url: "/images/brand-free-images/imperial-banner.png", width: 1920, height: 900, alt: "Imperial Essence Trading LLC luxury product portfolio" }],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full bg-white text-[#071321]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <LanguageProvider>
          <InquiryModalProvider>
            <SiteChrome>{children}</SiteChrome>
          </InquiryModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
