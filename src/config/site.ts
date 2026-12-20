export const site = {
  name: "Closely Info Tech",
  logo: "/images/brand/temporary.svg",
  contactUrl: "",
  useLiveHero:
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview",
  // Set individual absolute HTTP(S) URLs when demos are published.
  demos: {
    fashion: "",
    boutique: "",
    interior: "",
    phone: "",
  },
  links: ["Home", "Services", "Our Work", "Live Demos", "About Us", "Contact"],
};
