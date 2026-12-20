"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ArrowUpRight } from "lucide-react";
import { activeServices } from "@/data/serviceCatalog";
import { publishedDemos } from "@/data/demos";
import type { ServiceAssets, Service } from "@/types/service";
import Action from "./Action";
import ServicePreview from "./ServicePreview";

const mobileQuery = "(max-width: 900px)";
function subscribe(update: () => void) {
  const media = matchMedia(mobileQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
function DemoLinks({ service }: { service: Service }) {
  const demos = publishedDemos.filter((d) =>
    d.relatedServices.includes(service.previewType),
  );
  if (!demos.length) return null;
  return (
    <div className="service-demos">
      {demos.map((d) => (
        <a key={d.id} href={d.url} target="_blank" rel="noopener noreferrer">
          View Live Demo · {d.name} <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
export default function ServiceAccordion({
  assets,
}: {
  assets: ServiceAssets;
}) {
  const [active, setActive] = useState<string | null>(
    activeServices[0]?.id ?? null,
  );
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const mobile = useSyncExternalStore(
    subscribe,
    () => matchMedia(mobileQuery).matches,
    () => false,
  );
  const reduced = useReducedMotion();
  const selected = activeServices.find((s) => s.id === active) ?? null;
  const reveal = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduced ? 0 : delay, duration: reduced ? 0 : 0.2 },
  });
  // When a panel above closes, keep the newly selected heading below the sticky bar.
  function keepVisible() {
    const row = rows.current.find(
      (button) => button?.getAttribute("aria-expanded") === "true",
    );
    if (!row) return;
    const gap =
      row.getBoundingClientRect().top -
      (document.querySelector("header")?.offsetHeight ?? 0) -
      10;
    if (gap < -1) window.scrollBy({ top: gap, behavior: "instant" });
  }
  return (
    <div className="service-layout">
      <div className="service-list">
        {activeServices.map((service, i) => {
          const open = service.id === active;
          return (
            <div key={service.id} className="service-item">
              <h3>
                <button
                  type="button"
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  aria-expanded={open}
                  aria-controls={"details-" + service.id}
                  id={"select-" + service.id}
                  onClick={() =>
                    setActive((prev) =>
                      prev === service.id ? null : service.id,
                    )
                  }
                  onKeyDown={(e) => {
                    const count = activeServices.length;
                    const target = (
                      {
                        ArrowDown: (i + 1) % count,
                        ArrowUp: (i + count - 1) % count,
                        Home: 0,
                        End: count - 1,
                      } as Record<string, number>
                    )[e.key];
                    if (target !== undefined) {
                      e.preventDefault();
                      rows.current[target]?.focus();
                    }
                  }}
                >
                  <span>{service.number}</span>
                  {service.title}
                  <svg
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4 12h16" />
                    <motion.path
                      d="M12 4v16"
                      initial={false}
                      animate={{ scaleY: open ? 0 : 1 }}
                      transition={{ duration: reduced ? 0 : 0.24 }}
                      style={{ transformOrigin: "center" }}
                    />
                  </svg>
                </button>
              </h3>
              <div
                id={"details-" + service.id}
                role="region"
                aria-labelledby={"select-" + service.id}
                inert={!open}
                aria-hidden={!open}
              >
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key={service.id}
                      className="service-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{
                        height: 0,
                        opacity: 0,
                        transition: { duration: reduced ? 0 : 0.25 },
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.35,
                        ease: [0.25, 0.8, 0.25, 1],
                      }}
                      onUpdate={keepVisible}
                      onAnimationComplete={keepVisible}
                    >
                      <div className="service-details">
                        <motion.p {...reveal(0.025)}>
                          {service.description}
                        </motion.p>
                        {mobile && (
                          <ServicePreview service={service} assets={assets} />
                        )}
                        <div className="service-benefits">
                          <ul>
                            {service.features.map((f, j) => (
                              <motion.li key={f} {...reveal(0.06 + j * 0.05)}>
                                <Check size={16} />
                                {f}
                              </motion.li>
                            ))}
                          </ul>
                          <motion.div
                            {...reveal(0.06 + service.features.length * 0.05)}
                          >
                            <Action
                              label={service.ctaLabel}
                              style="service-action"
                              service={{ id: service.id, title: service.title }}
                            />
                            <DemoLinks service={service} />
                          </motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
      {!mobile && <ServicePreview service={selected} assets={assets} />}
    </div>
  );
}
