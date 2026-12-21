"use client";
import { useSyncExternalStore, useEffect } from "react";
import FeedbackSamples from "./FeedbackSamples";
import StoryViewer from "./StoryViewer";
import { demoById } from "@/data/demos";
import type { PublicTestimonial } from "@/types/testimonial";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  return () => window.removeEventListener("popstate", update);
}
function enabled() {
  return (
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) &&
    new URLSearchParams(location.search).get("preview") === "stories"
  );
}
// Local layout fixtures use studio demos and deliberately contain no client quotes or ratings.
const examples: PublicTestimonial[] = ["dakshin-nest", "ace-safety"].map(
  (slug, index) => ({
    id: "layout-" + index,
    isPublished: false,
    displayOrder: index + 1,
    approvedProjectCategory: demoById[slug].category,
    approvedTestimonial: index
      ? "Anonymous layout preview. Approved feedback would appear here."
      : "Layout preview. This space is reserved for an approved client quotation.",
    approvedDisplayName: index ? undefined : "Display name placeholder",
    approvedProfession: index ? undefined : "Profession placeholder",
    approvedProjectImage: demoById[slug].desktopImage,
    approvedProjectUrl: demoById[slug].url,
  }),
);
export default function StoryPreview() {
  const show = useSyncExternalStore(subscribe, enabled, () => false);
  useEffect(() => {
    if (show && location.hash === "#testimonials")
      document
        .getElementById("testimonials")
        ?.scrollIntoView({ behavior: "instant" });
  }, [show]);
  return show ? (
    <StoryViewer
      stories={examples}
      preview="Development layout preview · Studio demos only · No client feedback"
    />
  ) : (
    <FeedbackSamples />
  );
}
