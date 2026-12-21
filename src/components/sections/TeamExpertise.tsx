import { teamExpertise } from "@/data/teamExpertise";

export default function TeamExpertise() {
  return (
    <div className="expertise" role="group" aria-label="Shared team expertise">
      {teamExpertise.map((area, index) => (
        <div key={area.title}>
          <span aria-hidden="true">0{index + 1}</span>
          <h3>{area.title}</h3>
          <p>{area.description}</p>
          <ul>
            {area.capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
