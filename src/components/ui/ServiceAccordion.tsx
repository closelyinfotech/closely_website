"use client";
import {
  useEffect,
  useRef,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useReducedMotion } from "motion/react";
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
        <a
          key={d.id}
          href={d.url}
          data-demo-view={d.name}
          data-service-name={service.title}
          target="_blank"
          rel="noopener noreferrer"
        >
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
  useEffect(() => {
    function revealService(event?: Event) {
      const hash =
        event instanceof CustomEvent
          ? "#select-" + event.detail
          : location.hash;
      const service = activeServices.find((s) => hash === "#select-" + s.id);
      if (!service) return;
      anchor.current = null;
      setActive(service.id);
    }
    revealService();
    window.addEventListener("hashchange", revealService);
    window.addEventListener("closely:service", revealService);
    return () => {
      window.removeEventListener("hashchange", revealService);
      window.removeEventListener("closely:service", revealService);
    };
  }, []);
  const reduced = useReducedMotion();
  const selected = activeServices.find((s) => s.id === active) ?? null;
  const reveal = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduced ? 0 : delay, duration: reduced ? 0 : 0.2 },
  });
  // While earlier rows shrink, keep the clicked heading under the pointer.
  const anchor = useRef<{ index: number; top: number } | null>(null);
  useLayoutEffect(() => {
    const target = anchor.current;
    if (!target) return;
    const row = rows.current[target.index];
    if (!row) return;
    let frame = 0;
    const end = performance.now() + (reduced ? 0 : 380);
    function pin() {
      if (!row) return;
      const delta = row.getBoundingClientRect().top - target!.top;
      if (Math.abs(delta) > 1)
        window.scrollBy({ top: delta, behavior: "instant" });
      if (performance.now() < end) frame = requestAnimationFrame(pin);
    }
    pin();
    const stop = () => cancelAnimationFrame(frame);
    const stopForLink = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) stop();
    };
    document.addEventListener("click", stopForLink, true);
    window.addEventListener("hashchange", stop);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    return () => {
      stop();
      document.removeEventListener("click", stopForLink, true);
      window.removeEventListener("hashchange", stop);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
    };
  }, [active, reduced]);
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
                  onClick={(e) => {
                    anchor.current = {
                      index: i,
                      top: e.currentTarget.getBoundingClientRect().top,
                    };
                    setActive((prev) =>
                      prev === service.id ? null : service.id,
                    );
                  }}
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
                <motion.div
                  className="service-panel"
                  initial={false}
                  animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  transition={{
                    duration: reduced ? 0 : open ? 0.35 : 0.25,
                    ease: [0.25, 0.8, 0.25, 1],
                  }}
                >
                  <div
                    className="service-details"
                    key={open ? "expanded" : "closed"}
                  >
                    <motion.p {...reveal(0.025)}>
                      {service.description}
                    </motion.p>
                    {mobile && open && (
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
              </div>
            </div>
          );
        })}
      </div>
      {!mobile && <ServicePreview service={selected} assets={assets} />}
    </div>
  );
}
