import type { PublicTestimonial } from "@/types/testimonial";
// Fictional examples only. Add real, approved records to testimonials.ts.
export const samples: PublicTestimonial[] = [
  {
    id: "sample-model",
    approvedDisplayName: "Mira Vale",
    approvedProfession: "Model",
    approvedProjectCategory: "Modelling portfolio",
    approvedTestimonial:
      "My book used to live in a dozen different folders. Now I can send one link to a casting director and let the photographs speak for themselves.",
    approvedRating: 5,
    isPublished: false,
    displayOrder: 1,
  },
  {
    id: "sample-personal",
    approvedDisplayName: "Ishan Reed",
    approvedProfession: "Product designer",
    approvedProjectCategory: "Professional personal portfolio",
    approvedTestimonial:
      "I wanted people to understand the decisions behind each design. The case studies give that story room without getting in the way of the work.",
    approvedRating: 5,
    isPublished: false,
    displayOrder: 2,
  },
  {
    id: "sample-business",
    approvedDisplayName: "Tara Linden",
    approvedProfession: "Studio owner",
    approvedProjectCategory: "Business website",
    approvedTestimonial:
      "Customers can now see what we offer, compare services and send an enquiry from their phone. The site feels like walking into our studio.",
    approvedRating: 5,
    isPublished: false,
    displayOrder: 3,
  },
];
