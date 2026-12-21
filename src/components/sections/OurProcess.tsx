"use client";
import { useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { steps } from "@/data/process";
import ProcessIllustration from "../animations/ProcessIllustration";

function TimelineStep({ index, current }: { index: number; current: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const visible = useInView(ref);
  const step = steps[index];
  return (
    <li
      ref={ref}
      data-visible={visible}
      aria-current={current ? "step" : undefined}
    >
      <span className="timeline-node" aria-hidden="true" />
      <div>
        <span className="step-number">0{index + 1}</span>
        <h3>{step.title}</h3>
        <p>{step.description}</p>
      </div>
      <div className="step-mobile-art">
        <ProcessIllustration step={step.id} />
      </div>
    </li>
  );
}
export default function OurProcess() {
  const line = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const reduced = useReducedMotion();
  const [{ current, fast }, setStep] = useState({ current: 0, fast: false });
  const lastStep = useRef({ index: 0, time: -Infinity });
  const { scrollYProgress } = useScroll({
    target: line,
    offset: ["start 52%", "end 52%"],
  });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.round(value * (steps.length - 1));
    if (next === lastStep.current.index) return;
    const now = performance.now();
    const rapid =
      now - lastStep.current.time < 430 ||
      Math.abs(next - lastStep.current.index) > 1;
    lastStep.current = { index: next, time: now };
    setStep({ current: next, fast: rapid });
  });
  return (
    <section
      ref={section}
      id="process"
      data-visible={visible}
      aria-labelledby="process-title"
      className="studio-section"
    >
      <div className="wrap process-layout">
        <div className="process-intro">
          <p className="work-index">05 / OUR PROCESS</p>
          <h2 id="process-title">
            From our first conversation to your <span>launch day</span>
            <b>.</b>
          </h2>
          <p className="studio-copy">
            A clear, collaborative process that keeps you involved at every
            important step.
          </p>
          <div
            className="process-stage"
            data-fast={fast}
            data-step={steps[current].id}
          >
            <ProcessIllustration key={current} step={steps[current].id} />
          </div>
        </div>
        <div
          className="process-timeline"
          style={{ "--count": steps.length } as React.CSSProperties}
        >
          <div ref={line} className="timeline-line" aria-hidden="true">
            <motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} />
          </div>
          <ol>
            {steps.map((step, i) => (
              <TimelineStep key={step.id} current={current === i} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
