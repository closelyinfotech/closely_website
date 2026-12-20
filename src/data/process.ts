export const steps = [
  {
    id: "discover",
    title: "Discover",
    description: "Tell us about your idea, audience and requirements.",
  },
  {
    id: "plan",
    title: "Plan & Quote",
    description:
      "We agree on the features, timeline, deliverables and quotation.",
  },
  {
    id: "design",
    title: "Design",
    description: "Explore the visual direction and review the proposed design.",
  },
  {
    id: "develop",
    title: "Develop",
    description:
      "We build your website and integrate the agreed functionality.",
  },
  {
    id: "review",
    title: "Review & Refine",
    description:
      "Test your website, share feedback and approve the final changes.",
  },
  {
    id: "launch",
    title: "Launch & Support",
    description:
      "We publish your website and provide guidance and agreed ongoing support.",
  },
] as const;
export type StepId = (typeof steps)[number]["id"];
