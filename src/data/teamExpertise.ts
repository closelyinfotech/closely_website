interface Expertise {
  title: string;
  description: string;
  capabilities: readonly string[];
}
export const teamExpertise: readonly Expertise[] = [
  {
    title: "Business Analysis & Client Relations",
    description:
      "Understanding your goals, gathering requirements and keeping communication clear throughout the project.",
    capabilities: [
      "Business development",
      "Requirement analysis",
      "Client communication",
      "Project coordination",
    ],
  },
  {
    title: "Design & Frontend Engineering",
    description:
      "Creating thoughtful interfaces that reflect your identity and work across different devices.",
    capabilities: [
      "UI/UX design",
      "Responsive development",
      "Website interactions",
      "Frontend performance",
    ],
  },
  {
    title: "Backend & Application Engineering",
    description:
      "Building the systems that power your website and support your business operations.",
    capabilities: [
      "API development",
      "Database architecture",
      "Business automation",
      "Application integrations",
    ],
  },
];
