import type { Project } from "@/types/project";

function project(
  data: Omit<Project, "desktopImage" | "desktopScrollImage" | "mobileImage">,
): Project {
  const base = "/images/projects/" + data.slug;
  return {
    ...data,
    desktopImage: base + "/desktop.webp",
    desktopScrollImage: base + "/desktop-scroll.webp",
    mobileImage: base + "/mobile.webp",
  };
}
const projects: Project[] = [
  project({
    id: "01",
    slug: "sherin",
    name: "Sherin M.J.",
    category: "Fashion & Modelling",
    websiteUrl: "https://sherinmj.vercel.app/",
    backgroundColor: "#E9DFD2",
    description:
      "An elegant editorial portfolio designed to capture Sherin's individuality through refined typography, expressive photography and a curated showcase of her modelling journey.",
    features: ["Personal Branding", "Fashion Gallery", "Editorial Design"],
    status: "completed",
    featured: true,
    displayOrder: 1,
    publicationApproved: false,
  }),
  project({
    id: "02",
    slug: "rajapradhap",
    name: "Rajapradhap K.",
    category: "Education & Technology",
    websiteUrl: "https://raja-portfolio-six.vercel.app/",
    backgroundColor: "#16192F",
    description:
      "A technology-inspired professional portfolio showcasing Rajapradhap's expertise in robotics engineering, STEM education, student mentorship and technical innovation.",
    features: [
      "Professional Portfolio",
      "Technical Expertise",
      "Career Journey",
    ],
    status: "completed",
    featured: true,
    displayOrder: 2,
    publicationApproved: false,
  }),
  project({
    id: "03",
    slug: "priya-couture",
    name: "Priya Couture",
    category: "E-Commerce & Fashion Retail",
    websiteUrl: "https://priya-couture-web.vercel.app/",
    backgroundColor: "#DCE5D8",
    description:
      "A fashion-forward e-commerce storefront designed for Priya Couture, bringing curated clothing collections, everyday elegance and boutique shopping into a seamless digital experience.",
    features: ["Product Catalogue", "Shopping Interface", "Fashion Retail"],
    status: "in-development",
    featured: true,
    displayOrder: 3,
    publicationApproved: false,
  }),
  project({
    id: "04",
    slug: "mishal",
    name: "Mishal S",
    category: "Fashion & Lifestyle",
    websiteUrl: "https://mishal-liart.vercel.app/",
    backgroundColor: "#FFD5A8",
    description:
      "A vibrant fashion and lifestyle portfolio that brings Mishal's personality, creative journey and modelling work together in one expressive digital experience.",
    features: [
      "Fashion Portfolio",
      "Lifestyle Photography",
      "Personal Branding",
    ],
    status: "completed",
    featured: true,
    displayOrder: 4,
    publicationApproved: false,
  }),
];
const preview =
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview" ||
  (!process.env.VERCEL_ENV && process.env.PROJECT_PREVIEW === "1");
export const featuredProjects = projects
  .filter((p) => p.featured && (preview || p.publicationApproved))
  .sort((a, b) => a.displayOrder - b.displayOrder);
