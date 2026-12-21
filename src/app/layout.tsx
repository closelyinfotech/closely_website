import type { Metadata } from "next";
import {
  siteUrl,
  title,
  description,
  socialImage,
  organization,
} from "@/config/seo";
import localFont from "next/font/local";
import { site } from "@/config/site";
import "./globals.css";
const display = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  variable: "--display",
  weight: "300 700",
});
const body = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--body",
  weight: "200 800",
});
const mono = localFont({
  src: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--mono",
  preload: false,
  // Match IBM Plex Mono’s character width so the mobile eyebrow keeps its line count.
  adjustFontFallback: false,
  fallback: ["monospace"],
});
const alt =
  "Closely Info Tech — We bring your vision closer to the world. Portfolio and business website previews.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    title,
    description,
    siteName: site.name,
    url: siteUrl,
    locale: "en_IN",
    images: [{ url: socialImage, width: 1200, height: 630, alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: socialImage, alt }],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      ...[16, 32].map((n) => ({
        url: "/favicon-" + n + ".png",
        sizes: n + "x" + n,
        type: "image/png",
      })),
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={[display.variable, body.variable, mono.variable].join(" ")}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
