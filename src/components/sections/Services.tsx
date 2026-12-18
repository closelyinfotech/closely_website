"use client";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { services } from "@/data/services";
export default function Services() {
  const [paused, set] = useState(false);
  return (
    <section aria-label="Services" className="strip">
      <div className="marquee">
        <div
          className="track"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[0, 1, 2, 3].map((i) => (
            <ul key={i} aria-hidden={i !== 0}>
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button
        aria-label={paused ? "Play services" : "Pause services"}
        onClick={() => set(!paused)}
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </section>
  );
}
