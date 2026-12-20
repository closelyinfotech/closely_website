import type { PreviewType } from "@/types/service";
export interface Demo {
  id: string;
  name: string;
  slug: string;
  category: string;
  filter: string;
  background: string;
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
    filter: "Portfolios",
    background: "#EDE8DF",
    description:
      "A luxury editorial portfolio for models who want their personality and work to take centre stage.",
    url: "https://closely-portfolio-modelling.vercel.app/",
    desktopImage: "/images/demos/aria-valen/desktop.webp",
    mobileImage: "/images/demos/aria-valen/mobile.webp",
    scrollImage: null,
    features: [
      "Editorial photography",
      "Model profile",
      "Portfolio gallery",
      "Booking enquiries",
    ],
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
    filter: "Portfolios",
    background: "#D9E4F3",
    description:
      "A modern professional portfolio for founders, engineers and technology consultants.",
    url: "https://closelyportfolio-startup-founder.vercel.app/",
    desktopImage: "/images/demos/senthaazhini/desktop.webp",
    mobileImage: "/images/demos/senthaazhini/mobile.webp",
    scrollImage: null,
    features: [
      "Professional branding",
      "Technology expertise",
      "Project showcase",
      "Consultation enquiries",
    ],
    relatedServices: ["portfolio"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 4,
  },
  {
    id: "ace-safety",
    name: "Ace Safety",
    slug: "ace-safety",
    category: "B2B Product Catalogue",
    filter: "Product Catalogues",
    background: "#E9E8E3",
    description:
      "An interactive product catalogue for wholesalers, distributors and B2B businesses.",
    url: "https://closelyproductcatalogue.vercel.app/",
    desktopImage: "/images/demos/ace-safety/desktop.webp",
    mobileImage: "/images/demos/ace-safety/mobile.webp",
    scrollImage: null,
    features: [
      "Product catalogue",
      "Category filtering",
      "Minimum order quantity filters",
      "Enquiry list",
    ],
    relatedServices: ["business-website", "web-application"],
    isFeatured: false,
    isPublished: true,
    displayOrder: 5,
  },
  {
    id: "dakshin-nest",
    name: "Dakshin Nest",
    slug: "dakshin-nest",
    category: "Real Estate",
    filter: "Business",
    background: "#DCE8E9",
    description:
      "A sophisticated real estate website for showcasing properties and generating buyer enquiries.",
    url: "https://closely-realestate.vercel.app/",
    desktopImage: "/images/demos/dakshin-nest/desktop.webp",
    mobileImage: "/images/demos/dakshin-nest/mobile.webp",
    scrollImage: null,
    features: [
      "Property listings",
      "Location filtering",
      "Property discovery",
      "Consultation enquiries",
    ],
    relatedServices: ["business-website"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 2,
  },
  {
    id: "aurum",
    name: "AURUM",
    slug: "aurum",
    category: "Photography & Cinematography",
    filter: "Photography",
    background: "#242322",
    description:
      "A cinematic photography and filmmaking portfolio built around visual storytelling.",
    url: "https://closely-portfolio-photography.vercel.app/",
    desktopImage: "/images/demos/aurum/desktop.webp",
    mobileImage: "/images/demos/aurum/mobile.webp",
    scrollImage: null,
    features: [
      "Photography collections",
      "Visual storytelling",
      "Creative studio profile",
      "Collaboration enquiries",
    ],
    relatedServices: ["portfolio"],
    isFeatured: true,
    isPublished: true,
    displayOrder: 3,
  },
];
export const publishedDemos = demos
  .filter((d) => d.isPublished)
  .sort((a, b) => a.displayOrder - b.displayOrder);
export const demoById = Object.fromEntries(
  publishedDemos.map((d) => [d.id, d]),
);
export interface DemoEnquiry {
  demoId: string;
  demoName: string;
  demoUrl: string;
  serviceId: PreviewType;
  category: string;
  source: "live-demo-gallery";
}
export function demoEnquiry(demo: Demo): DemoEnquiry {
  return {
    demoId: demo.id,
    demoName: demo.name,
    demoUrl: demo.url,
    serviceId: demo.relatedServices[0],
    category: demo.category,
    source: "live-demo-gallery",
  };
}
