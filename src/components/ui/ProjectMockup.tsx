"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronsDown, ChevronsUp } from "lucide-react";
import type { Project } from "@/types/project";

export default function ProjectMockup({ project: p }: { project: Project }) {
  const [requested, request] = useState(false);
  const [ready, loaded] = useState(false);
  const [hover, setHover] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const active = expanded || hover;
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div
      className="mockup"
      style={{ backgroundColor: p.backgroundColor }}
      data-active={active}
      data-scroll={active && ready}
      onPointerEnter={(e) => {
        if (
          e.pointerType === "mouse" &&
          window.matchMedia(
            "(min-width: 901px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
          ).matches
        ) {
          timer.current = window.setTimeout(() => {
            request(true);
            setHover(true);
          }, 420);
        }
      }}
      onPointerLeave={() => {
        window.clearTimeout(timer.current);
        setHover(false);
      }}
    >
      <div className="browser-frame">
        <div className="chrome-bar" aria-hidden="true">
          <i />
          {new URL(p.websiteUrl).hostname}
        </div>
        <div className="browser-page">
          <Image
            src={p.desktopImage}
            alt={p.name + " desktop homepage"}
            width={1440}
            height={900}
            sizes="(max-width: 900px) 72vw, (max-width: 1620px) 35vw, 570px"
          />
          {requested && (
            <Image
              className="scroll-shot"
              src={p.desktopScrollImage}
              alt=""
              width={1440}
              height={900}
              unoptimized
              onLoad={() => loaded(true)}
            />
          )}
        </div>
      </div>
      <div className="device">
        <Image
          src={p.mobileImage}
          alt={p.name + " mobile homepage"}
          width={390}
          height={844}
          sizes="(max-width: 900px) 18vw, 130px"
        />
      </div>
      <a
        className="open-site"
        href={p.websiteUrl}
        data-project-view=""
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"Open " + p.name + " in a new tab"}
      >
        <ArrowUpRight />
      </a>
      <button
        type="button"
        className="preview-toggle"
        aria-pressed={expanded}
        aria-label={"Scroll preview of " + p.name}
        onClick={() => {
          request(true);
          setHover(false);
          setExpanded(!expanded);
        }}
      >
        {expanded ? <ChevronsUp size={16} /> : <ChevronsDown size={16} />}
        {expanded ? "Back to top" : "Scroll preview"}
      </button>
    </div>
  );
}
