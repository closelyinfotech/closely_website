import { site } from "./site";
import { contact, enquiry } from "./contact";

export const siteUrl =
  new URL(process.env.SITE_URL || "https://closelyinfotechcom.vercel.app")
    .origin + "/";
export const title =
  "Closely Info Tech | Website Design & Development in India";
export const description =
  "Closely Info Tech creates professional portfolios, business websites, e-commerce stores and custom web applications tailored to your goals.";
export const socialImage = siteUrl + "images/brand/social.jpg";
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: new URL(site.logo, siteUrl).href,
  email: contact.email,
  telephone: "+" + contact.whatsapp,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [enquiry("").instagram],
};
