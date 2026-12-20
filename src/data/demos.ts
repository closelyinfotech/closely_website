import type { PreviewType } from "@/types/service";
export interface Demo {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  url: string;
  desktopImage: string;
  mobileImage: string;
  scrollImage: string | null;
  features: string[];
  relatedServices: PreviewType[];
  isFeatured: boolean;
  isPublished: boolean;
  displayOrder: number;
}
export const demos: Demo[] = [
  {
    id: "aria-valen",
    name: "Aria Valen",
    slug: "aria-valen",
    category: "Modelling Portfolio",
    description:
      "An editorial model portfolio built around imagery and bookings.",
    url: "https://closely-portfolio-modelling.vercel.app/",
    desktopImage: "/images/demos/aria-valen/desktop.webp",
    mobileImage: "/images/demos/aria-valen/mobile.webp",
    scrollImage: null,
    features: ["Editorial gallery", "Booking enquiries"],
    relatedServices: ["portfolio"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 1,
  },
  {
    id: "senthaazhini",
    name: "Senthaazhini",
    slug: "senthaazhini",
    category: "Startup Founder Portfolio",
    description:
      "A founder profile connecting AI products, projects and experience.",
    url: "https://closelyportfolio-startup-founder.vercel.app/",
    desktopImage: "/images/demos/senthaazhini/desktop.webp",
    mobileImage: "/images/demos/senthaazhini/mobile.webp",
    scrollImage: null,
    features: ["Founder profile", "Project showcase"],
    relatedServices: ["portfolio"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 2,
  },
  {
    id: "ace-safety",
    name: "Ace Safety",
    slug: "ace-safety",
    category: "B2B Product Catalogue",
    description: "A searchable safety equipment catalogue for buyer enquiries.",
    url: "https://closelyproductcatalogue.vercel.app/",
    desktopImage: "/images/demos/ace-safety/desktop.webp",
    mobileImage: "/images/demos/ace-safety/mobile.webp",
    scrollImage: null,
    features: ["Product filtering", "Enquiry list"],
    relatedServices: ["web-application"],
    isFeatured: false,
    isPublished: true,
    displayOrder: 3,
  },
  {
    id: "dakshin-nest",
    name: "Dakshin Nest",
    slug: "dakshin-nest",
    category: "Real Estate",
    description:
      "A property search experience for buyers exploring premium homes.",
    url: "https://closely-realestate.vercel.app/",
    desktopImage: "/images/demos/dakshin-nest/desktop.webp",
    mobileImage: "/images/demos/dakshin-nest/mobile.webp",
    scrollImage: null,
    features: ["Property search", "Location filters"],
    relatedServices: ["business-website"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 4,
  },
  {
    id: "aurum",
    name: "AURUM",
    slug: "aurum",
    category: "Photography & Cinematography",
    description: "A cinematic showcase of photography and film.",
    url: "https://closely-portfolio-photography.vercel.app/",
    desktopImage: "/images/demos/aurum/desktop.webp",
    mobileImage: "/images/demos/aurum/mobile.webp",
    scrollImage: null,
    features: ["Photography", "Film archive"],
    relatedServices: ["portfolio"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 5,
  },
];
export const publishedDemos = demos
  .filter((d) => d.isPublished)
  .sort((a, b) => a.displayOrder - b.displayOrder);
export const demoById = Object.fromEntries(
  publishedDemos.map((d) => [d.id, d]),
);
