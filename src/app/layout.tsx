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
});
export const metadata = {
  title: site.name + " | Digital Design & Development Studio",
  description:
    "Independent studio in India designing and developing portfolios, business websites and online stores.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={[display.variable, body.variable, mono.variable].join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
