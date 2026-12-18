export interface Project {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  websiteUrl: string;
  desktopImage: string;
  desktopScrollImage: string;
  mobileImage: string;
  backgroundColor: string;
  features: string[];
  status: "completed" | "in-development";
  featured: boolean;
  displayOrder: number;
  publicationApproved: boolean;
  testimonial?: string;
}
