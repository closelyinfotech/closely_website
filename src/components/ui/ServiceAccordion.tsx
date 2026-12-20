"use client";
import { useRef, useState, useLayoutEffect } from "react";
import { Minus, Plus, Check } from "lucide-react";
import { activeServices } from "@/data/serviceCatalog";
import type { ServiceAssets } from "@/types/service";
import Action from "./Action";
import ServicePreview from "./ServicePreview";

export default function ServiceAccordion({
  assets,
}: {
  assets: ServiceAssets;
}) {
  const [index, select] = useState(0);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const anchor = useRef<number | null>(null);
  const selected = activeServices[index];
  useLayoutEffect(() => {
    const row = rows.current[index];
    if (row && anchor.current !== null) {
      const top = row.getBoundingClientRect().top;
      const header = document.querySelector("header")?.offsetHeight ?? 76;
      // Keep the selected heading visible when a taller panel above it closes.
      const mobile = matchMedia("(max-width: 900px)").matches;
      const desired = Math.max(header + 8, mobile
        ? Math.min(anchor.current, innerHeight * 0.34)
        : Math.min(top, innerHeight - 360));
      window.scrollBy({ top: top - desired, behavior: "instant" });
      anchor.current = null;
    }
  }, [index]);
  return (
    <div className="service-layout">
      <div className="service-list">
        {activeServices.map((service, i) => {
          const open = i === index;
          return (
            <div className="service-item" key={service.id}>
              <h3>
                <button
                  ref={(el) => {
                    rows.current[i] = el;
                  }}
                  type="button"
                  aria-expanded={open}
                  aria-controls={"details-" + service.id}
                  id={"select-" + service.id}
                  onClick={(e) => {
                    if (open) return;
                    anchor.current = e.currentTarget.getBoundingClientRect().top;
                    select(i);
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
                  {open ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div
                hidden={!open}
                className="service-details"
                id={"details-" + service.id}
                role="region"
                aria-labelledby={"select-" + service.id}
              >
                {open && (
                  <>
                    <p>{service.description}</p>
                    <div className="service-benefits">
                      <ul>
                        {service.features.map((f) => (
                          <li key={f}>
                            <Check size={16} />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Action
                        label={service.ctaLabel}
                        style="service-action"
                        service={{ id: service.id, title: service.title }}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ServicePreview service={selected} assets={assets} row={index + 3} />
    </div>
  );
}
