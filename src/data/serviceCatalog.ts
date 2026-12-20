import type { Service } from "@/types/service";
export const serviceCatalog: Service[] = [
  {
    id: "portfolio",
    number: "01",
    title: "Personal Portfolios",
    description:
      "Showcase your talent, experience and personality with a website designed around your individual identity.",
    features: [
      "Modelling and photography galleries",
      "Professional profiles",
      "Resume and achievement sections",
      "Social media and enquiry integration",
    ],
    ctaLabel: "Build My Portfolio",
    previewType: "portfolio",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "business-website",
    number: "02",
    title: "Business Websites",
    description:
      "Give customers a clear, professional place to discover your business, explore your services and get in touch.",
    features: [
      "Custom website design",
      "Digital Product Catalogue",
      "Service and company pages",
      "Contact and enquiry forms",
      "Domain and hosting setup",
    ],
    ctaLabel: "Build My Business Website",
    previewType: "business-website",
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "ecommerce",
    number: "03",
    title: "E-Commerce Development",
    description:
      "Bring your products online with a shopping experience designed around your brand and your customers.",
    features: [
      "Product catalogue and filtering",
      "Shopping cart and checkout",
      "Payment gateway integration",
      "Order and inventory management",
    ],
    ctaLabel: "Start My Online Store",
    previewType: "ecommerce",
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "web-application",
    number: "04",
    title: "Custom Web Applications",
    description:
      "Simplify everyday business operations with software built around your team's processes and requirements.",
    features: [
      "Admin dashboards",
      "Customer management",
      "Workflow automation",
      "Reports and third-party integrations",
    ],
    ctaLabel: "Discuss My Application",
    previewType: "web-application",
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "mobile-application",
    number: "05",
    title: "Mobile Applications",
    description:
      "Give your customers convenient access to your services through mobile applications designed for everyday use.",
    features: [
      "Customer-facing applications",
      "User accounts",
      "Payment integration",
      "Notifications and service management",
    ],
    ctaLabel: "Discuss My App Idea",
    previewType: "mobile-application",
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "landing-page",
    number: "06",
    title: "Landing Pages",
    description:
      "Turn campaign visitors into enquiries with focused landing pages designed around a single customer action.",
    features: [
      "Campaign-specific designs",
      "Lead capture forms",
      "WhatsApp integration",
      "Conversion tracking setup",
    ],
    ctaLabel: "Create My Landing Page",
    previewType: "landing-page",
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "redesign",
    number: "07",
    title: "Website Redesign",
    description:
      "Refresh your existing website with clearer content, modern design and an improved mobile experience.",
    features: [
      "Visual redesign",
      "Mobile optimisation",
      "Navigation improvements",
      "Performance improvements",
    ],
    ctaLabel: "Redesign My Website",
    previewType: "redesign",
    displayOrder: 7,
    isActive: true,
  },
  {
    id: "maintenance",
    number: "08",
    title: "Maintenance & Support",
    description:
      "Keep your website up to date with ongoing technical support, content changes and routine maintenance.",
    features: [
      "Content and image updates",
      "Bug fixes",
      "Hosting and domain assistance",
      "Performance and security reviews",
    ],
    ctaLabel: "Get Website Support",
    previewType: "maintenance",
    displayOrder: 8,
    isActive: true,
  },
];
export const activeServices = serviceCatalog
  .filter((s) => s.isActive)
  .sort((a, b) => a.displayOrder - b.displayOrder);
