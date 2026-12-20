import { publishedDemos } from "@/data/demos";
import DemoShowcase from "../demos/DemoShowcase";
import "../demos/gallery.css";

export default function LiveDemos() {
  if (!publishedDemos.length) return null;
  return (
    <section id="demos" className="gallery" aria-labelledby="gallery-heading">
      <div className="wrap">
        <div className="gallery-intro">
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
              03 / LIVE DEMOS
            </p>
            <h2 id="gallery-heading">
              Find a design
              <br />
              that feels like <span>you</span>
              <b>.</b>
            </h2>
          </div>
          <p>
            Explore our live website demos, discover different styles and find
            inspiration for your next project.
          </p>
        </div>
        <DemoShowcase />
      </div>
    </section>
  );
}
