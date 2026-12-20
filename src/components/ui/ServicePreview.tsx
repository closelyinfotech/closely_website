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
  portfolio: [Portfolios, "Modelling and professional portfolios"],
  "business-website": [
    Studio,
    "Interior design studio with project enquiry form",
  ],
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
export default function ServicePreview({
  service,
  assets,
  row,
}: {
  service: Service;
  assets: ServiceAssets;
  row: number;
}) {
  const reduced = useReducedMotion();
  const [Scene, description] = scenes[service.previewType];
  const caption =
    service.id === "portfolio"
      ? "Client portfolios"
      : service.id === "ecommerce" && assets["priya-couture"]
        ? "Priya Couture · In development / Concept bag"
        : "Studio concept";
  return (
    <div
      className="service-stage"
      style={{ "--preview-row": row } as React.CSSProperties}
    >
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
          key={service.id}
          aria-label={description}
          initial={reduced ? false : { opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.38 }}
        >
          <div className="scene" aria-hidden={service.id !== "redesign"}>
            <Scene assets={assets} />
          </div>
          <figcaption>{caption}</figcaption>
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
