export type PreviewType =
  | "portfolio"
  | "business-website"
  | "ecommerce"
  | "web-application"
  | "mobile-application"
  | "landing-page"
  | "redesign"
  | "maintenance";
export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  features: string[];
  ctaLabel: string;
  previewType: PreviewType;
  displayOrder: number;
  isActive: boolean;
}
export type ServiceContext = Pick<Service, "id" | "title">;
export type ServiceAssets = Record<
  string,
  { desktop: string; mobile: string; websiteUrl: string }
>;
