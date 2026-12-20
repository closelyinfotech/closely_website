"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Service, ServiceAssets, PreviewType } from "@/types/service";
import {
  Portfolios,
  Studio,
  Shop,
  Dashboard,
  Booking,
  Landing,
  Comparison,
  Support,
} from "../previews/ServiceScenes";
import "../previews/scenes.css";
const scenes = {
  portfolio: [Portfolios, "Aria Valen, AURUM and Senthaazhini demos"],
  "business-website": [Studio, "Dakshin Nest real estate demo"],
  ecommerce: [Shop, "Fashion storefront and illustrative shopping bag"],
  "web-application": [
    Dashboard,
    "Customer records, activity and reporting dashboard",
  ],
  "mobile-application": [
    Booking,
    "Home services app from selection to booking confirmation",
  ],
  "landing-page": [Landing, "Desktop and mobile campaign for a studio lamp"],
  redesign: [Comparison, "Compare two designs for the same interiors studio"],
  maintenance: [
    Support,
    "Site health, maintenance checklist and recent updates",
  ],
} as const satisfies Record<
  PreviewType,
  readonly [React.ComponentType<{ assets: ServiceAssets }>, string]
>;
function Idea() {
  return (
    <div className="service-idea">
      <svg viewBox="0 0 210 180" fill="none" aria-hidden="true">
        <g strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
          <path
            stroke="#89adcf"
            d="M18 72L53 20Q65 4 89 16L191 60Q165 -3 129 22"
          />
          <path
            stroke="var(--aqua)"
            d="M111 38L73 60V122L143 162Q169 175 192 118L135 142"
          />
          <path stroke="var(--gold)" d="M11 92L47 151Q62 177 102 157" />
        </g>
        {[
          [11, 92],
          [73, 60],
          [73, 122],
          [192, 118],
        ].map(([cx, cy], i) => (
          <circle
            key={cy}
            cx={cx}
            cy={cy}
            r={i ? 6 : 9}
            fill={i ? "var(--aqua)" : "var(--gold)"}
          />
        ))}
      </svg>
      <strong>Every great project starts with an idea.</strong>
      <p>Select a service to explore what we can build together.</p>
    </div>
  );
}
export default function ServicePreview({
  service,
  assets,
}: {
  service: Service | null;
  assets: ServiceAssets;
}) {
  const reduced = useReducedMotion();
  const [Scene, description] = service
    ? scenes[service.previewType]
    : ([Idea, undefined] as const);
  const caption =
    service?.id === "portfolio"
      ? "Portfolio demos"
      : service?.id === "business-website"
        ? "Dakshin Nest · Real estate demo"
        : service?.id === "ecommerce" && assets["priya-couture"]
          ? "Priya Couture · In development / Concept bag"
          : "Studio concept";
  return (
    <div className="service-stage">
      <svg className="service-lines" viewBox="0 0 640 560" aria-hidden="true">
        <path
          d="M-10 150L190 35 565 250V510L390 610M655 332L360 503 60 330V180L410 -20"
          stroke="currentColor"
          fill="none"
        />
        <circle cx="190" cy="35" r="4" fill="var(--gold)" />
        <circle cx="360" cy="503" r="5" fill="var(--aqua)" />
      </svg>
      <AnimatePresence initial={false}>
        <motion.figure
          key={service?.id ?? "idea"}
          aria-label={description}
          initial={reduced ? false : { opacity: 0, y: 10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -10 }}
          transition={{
            duration: reduced ? 0 : 0.4,
            ease: [0.22, 0.75, 0.25, 1],
          }}
        >
          <div
            className="scene"
            aria-hidden={!!service && service.id !== "redesign"}
          >
            <Scene assets={assets} />
          </div>
          {service && <figcaption>{caption}</figcaption>}
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
