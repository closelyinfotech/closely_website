export interface PublicTestimonial {
  id: string;
  projectId?: string;
  approvedDisplayName?: string;
  approvedProfession?: string;
  approvedTestimonial: string;
  approvedRating?: number;
  approvedProjectImage?: string;
  approvedProjectCategory?: string;
  approvedProjectUrl?: string;
  isPublished: boolean;
  displayOrder: number;
}
