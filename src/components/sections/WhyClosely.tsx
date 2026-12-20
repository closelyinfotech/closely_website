"use client";
import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { advantages } from "@/data/advantages";
import BrandNetwork from "../animations/BrandNetwork";

export default function WhyClosely() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref);
  const [active, select] = useState(0);
  return (
    <section
      id="why-closely"
      ref={ref}
      data-visible={visible}
      aria-labelledby="why-title"
      className="studio-section"
    >
      <div className="wrap why-layout">
        <div className="why-intro">
          <p className="eyebrow">04 / WHY CLOSELY</p>
          <h2 id="why-title">
            Big ideas.
            <br />A team that works
            <br />
            <span>closely</span> with you<b>.</b>
          </h2>
          <p className="studio-copy">
            We&apos;re a small team of designers and developers who work
            directly with you, from the first conversation to the final launch
            and beyond.
          </p>
        </div>
        <BrandNetwork active={active} select={select} />
        <div className="advantages">
          {advantages.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              style={{ animationDelay: i * 0.055 + "s" }}
              aria-pressed={active === i}
              aria-controls="benefit-copy"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") select(i);
              }}
              onClick={() => select(i)}
            >
              <span>0{i + 1}</span>
              {title}
            </button>
          ))}
          <div id="benefit-copy" aria-live="polite" aria-atomic="true">
            <p key={active}>
              <span className="sr-only">{advantages[active].title}. </span>
              {advantages[active].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
