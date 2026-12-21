import { technologies } from "@/data/technologies";
import Action from "../ui/Action";
import { Database } from "lucide-react";
export default function TechnologyStack() {
  return (
    <section className="tech-stack" aria-labelledby="tech-title">
      <div className="wrap">
        <h2 id="tech-title">Built with modern technology.</h2>
        <ul>
          {technologies.map(({ name, icon, color }) => (
            <li
              key={name}
              tabIndex={0}
              style={{ "--brand-color": color } as React.CSSProperties}
            >
              {icon ? (
                <span
                  aria-hidden="true"
                  style={{
                    maskImage: "url(/images/technologies/" + icon + ".svg)",
                  }}
                />
              ) : (
                <Database aria-hidden="true" size={25} />
              )}
              {icon === "dotnet" ? (
                <span className="sr-only">{name}</span>
              ) : (
                name
              )}
            </li>
          ))}
        </ul>
        <div className="studio-invite">
          <h3>Ready to bring your idea to life?</h3>
          <Action label="Start a Project" style="primary" />
        </div>
      </div>
    </section>
  );
}
