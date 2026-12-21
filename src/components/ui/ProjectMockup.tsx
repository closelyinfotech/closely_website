"use client";
import { useCallback, useState, useEffect, useRef } from "react";
import {
  DecodedFrame,
  PreviewLink,
  useNearby,
  waitForImage,
} from "./DecodedFrame";
import Image from "next/image";
import { ArrowUpRight, ChevronsDown, ChevronsUp } from "lucide-react";
import type { Project } from "@/types/project";

export default function ProjectMockup({ project: p }: { project: Project }) {
  const [nearRef, near] = useNearby<HTMLDivElement>();
  const [status, setStatus] = useState<boolean | null>(null);
  const [scrollError, setScrollError] = useState(false);
  const [requested, request] = useState(false);
  const [ready, loaded] = useState(false);
  const [hover, setHover] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const scrollRef = useCallback((img: HTMLImageElement | null) => {
    if (!img) return;
    const controller = new AbortController();
    waitForImage(img, controller.signal).then(
      () => {
        if (!controller.signal.aborted) {
          controller.abort();
          loaded(true);
        }
      },
      () => {
        if (!controller.signal.aborted) {
          controller.abort();
          setScrollError(true);
        }
      },
    );
    return () => controller.abort();
  }, []);
  const active = expanded || hover;
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div
      ref={nearRef}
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
      {near && (
        <DecodedFrame
          className="project-art"
          fallback={<PreviewLink url={p.websiteUrl} name={p.name} />}
          onSettled={setStatus}
        >
          <div className="browser-frame">
            <div className="chrome-bar" aria-hidden="true">
              <i />
              {new URL(p.websiteUrl).hostname}
            </div>
            <div className="browser-page">
              <Image
                loading="eager"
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
                  data-optional=""
                  data-decoded={ready ? "" : undefined}
                  loading="eager"
                  ref={scrollRef}
                />
              )}
            </div>
          </div>
          <div className="device">
            <Image
              loading="eager"
              src={p.mobileImage}
              alt={p.name + " mobile homepage"}
              width={390}
              height={844}
              sizes="(max-width: 900px) 18vw, 130px"
            />
          </div>
        </DecodedFrame>
      )}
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
      {status && !scrollError && (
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
      )}
    </div>
  );
}
