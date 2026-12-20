import { featuredProjects } from "@/data/projects";
import ProjectCard from "../ui/ProjectCard";
import Action from "../ui/Action";
import "./work.css";

export default function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="work">
      <div className="wrap">
        <div className="work-intro">
          <div>
            <p className="work-index">
              <svg
                aria-hidden="true"
                width="55"
                height="22"
                viewBox="0 0 55 22"
              >
                <path
                  d="M4 17H21L33 5H51"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.5"
                />
                <circle cx="4" cy="17" r="4" fill="var(--gold)" />
                <circle cx="51" cy="5" r="3" fill="currentColor" />
              </svg>
              01 / SELECTED WORK
            </p>
            <h2 id="work-title">
              Different visions.
              <br />
              One <span>creative partner</span>.
            </h2>
          </div>
          <p>
            {featuredProjects.length
              ? "From personal brands to online stores, discover how we bring our clients' ideas to life through thoughtful design and development."
              : "We’ll share our latest portfolios and online stores here soon."}
          </p>
        </div>
        {featuredProjects.length > 0 && (
          <div className="work-grid">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        )}
        <div className="work-end">
          <div>
            <h3>Have something similar in mind?</h3>
            <p>Let&apos;s create a website that feels uniquely yours.</p>
          </div>
          <Action label="Start a Project" style="primary" />
        </div>
      </div>
    </section>
  );
}
