import type { PublicTestimonial } from "@/types/testimonial";

// Server-side source. Never join project or private feedback records into the public payload.
const testimonials: readonly PublicTestimonial[] = [];

export function publicStories(
  records: readonly PublicTestimonial[] = testimonials,
): PublicTestimonial[] {
  return records
    .filter(
      (record) =>
        record.isPublished === true && record.approvedTestimonial.trim(),
    )
    .map(
      ({
        id,
        projectId,
        approvedDisplayName,
        approvedProfession,
        approvedTestimonial,
        approvedRating,
        approvedProjectImage,
        approvedProjectUrl,
        approvedProjectCategory,
        displayOrder,
      }) => ({
        id,
        projectId,
        approvedProjectCategory,
        approvedDisplayName: approvedDisplayName?.trim() || undefined,
        approvedProfession: approvedProfession?.trim() || undefined,
        approvedTestimonial,
        approvedRating:
          approvedRating !== undefined &&
          approvedRating >= 1 &&
          approvedRating <= 5
            ? approvedRating
            : undefined,
        approvedProjectImage:
          approvedProjectImage && /^\/(?!\/)/.test(approvedProjectImage)
            ? approvedProjectImage
            : undefined,
        approvedProjectUrl:
          approvedProjectUrl &&
          URL.canParse(approvedProjectUrl) &&
          new URL(approvedProjectUrl).protocol === "https:"
            ? approvedProjectUrl
            : undefined,
        isPublished: true,
        displayOrder,
      }),
    )
    .sort((a, b) => a.displayOrder - b.displayOrder);
}
