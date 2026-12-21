import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";
import ProjectMockup from "./ProjectMockup";

export default function ProjectCard({ project: p }: { project: Project }) {
  const pending = p.status === "in-development";
  return (
    <article className="project">
      <ProjectMockup project={p} />
      <div className="project-meta">
        <span>
          {p.id} / {p.category}
        </span>
        {pending && <span className="pending">In Development</span>}
      </div>
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      <ul>
        {p.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <a
        className="visit"
        href={p.websiteUrl}
        data-project-view=""
        target="_blank"
        rel="noopener noreferrer"
      >
        {pending ? "Preview Storefront" : "Visit Website"}
        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
        <ArrowUpRight size={19} />
      </a>
    </article>
  );
}
