"use client";
import { useRef, useState, useEffect, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Share2,
  Check,
  Link2,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useNearby } from "../ui/DecodedFrame";
import Image from "next/image";
import { publishedDemos, demoEnquiry, type Demo } from "@/data/demos";
import Action from "../ui/Action";
import {
  DemoDevicePreview,
  Devices,
  DemoPreviewDialog,
  LiveLink,
  type Device,
} from "./DemoDevicePreview";

const filters = ["All", ...new Set(publishedDemos.map((d) => d.filter))];
const available = (filter: string) =>
  publishedDemos.filter((d) => filter === "All" || d.filter === filter);
const pad = (n: number) => String(n).padStart(2, "0");
const query = "(max-width: 640px)";
function subscribe(update: () => void) {
  const mq = matchMedia(query);
  mq.addEventListener("change", update);
  return () => mq.removeEventListener("change", update);
}
function ShareDesign({ demo }: { demo: Demo }) {
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState("");
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(""), 2600);
    return () => clearTimeout(t);
  }, [message]);
  async function share(copyOnly = false) {
    const url = new URL(location.href);
    url.searchParams.delete("preview");
    url.searchParams.set("demo", demo.slug);
    url.hash = "demos";
    if (!copyOnly && navigator.share) {
      try {
        await navigator.share({
          title: demo.name + " | Closely Info Tech",
          url: url.href,
        });
        return;
      } catch (e) {
        if (e instanceof Error && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url.href);
      setManual("");
      setMessage("Link copied");
    } catch {
      setManual(url.href);
    }
  }
  return (
    <div className="design-share">
      <button onClick={() => share()}>
        <Share2 size={16} />
        Share Design
      </button>
      <button onClick={() => share(true)} aria-label="Copy Link">
        <Link2 size={16} />
        <span role="status">{message || "Copy Link"}</span>
      </button>
      {manual && (
        <input
          readOnly
          aria-label="Copy link"
          value={manual}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}

export default function DemoShowcase() {
  const small = useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
  const [override, changeDevice] = useState<Device | null>(null);
  const device = override ?? (small ? "mobile" : "desktop");
  const [selection, setSelection] = useState({
    filter: "All",
    slug: publishedDemos[0].slug,
  });
  const { filter, slug } = selection;
  const [nearRef, near] = useNearby<HTMLDivElement>();
  const list = available(filter);
  const index = list.findIndex((d) => d.slug === slug);
  const demo = list[index];
  const [expanded, expand] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    function followLink() {
      const url = new URL(location.href);
      const match = publishedDemos.find(
        (d) => d.slug === url.searchParams.get("demo"),
      );
      if (!match || (url.hash && url.hash !== "#demos")) return;
      setSelection({ slug: match.slug, filter: "All" });
      document.getElementById("demos")?.scrollIntoView({ behavior: "instant" });
    }
    const frame = requestAnimationFrame(followLink);
    window.addEventListener("popstate", followLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", followLink);
    };
  }, []);
  useEffect(() => {
    const rail = thumbs.current;
    const item = rail?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!rail || !item) return;
    const r = rail.getBoundingClientRect(),
      b = item.getBoundingClientRect();
    if (b.left < r.left || b.right > r.right)
      rail.scrollBy({
        left: b.left - r.left + (b.width - r.width) / 2,
        behavior: reduced ? "instant" : "smooth",
      });
  }, [slug, filter, reduced]);
  function step(delta: number) {
    setSelection((prev) => {
      const demos = available(prev.filter);
      const next =
        (demos.findIndex((d) => d.slug === prev.slug) + delta + demos.length) %
        demos.length;
      return { ...prev, slug: demos[next].slug };
    });
  }
  function setDevice(d: Device) {
    changeDevice(d);
  }
  const controls = { device, setDevice };
  const fade = (delay: number) => ({
    initial: reduced ? (false as const) : { opacity: 0.2, y: 5 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.32, delay: reduced ? 0 : delay },
  });
  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter demos">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={(e) => {
              const matches = available(f);
              const next = matches.find((d) => d.slug === slug) ?? matches[0];
              setSelection({
                filter: f,
                slug: next.slug,
              });
              const rail = e.currentTarget.parentElement!;
              rail.scrollTo({
                left: e.currentTarget.offsetLeft - 16,
                behavior: reduced ? "instant" : "smooth",
              });
            }}
          >
            {f}
            {filter === f && (
              <motion.span
                layoutId="demo-selection"
                transition={{ duration: reduced ? 0 : 0.28 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="gallery-main" ref={nearRef}>
        <div
          className="gallery-canvas"
          style={{ backgroundColor: demo.background }}
        >
          <div className="gallery-bar">
            <Devices {...controls} />
            <button
              ref={trigger}
              aria-label="Expand preview"
              onClick={() => expand(true)}
            >
              <Maximize2 size={18} />
            </button>
          </div>
          <div
            className="swipe-area"
            onPointerDown={(e) => {
              if ((e.target as Element).closest("a")) return;
              if (e.isPrimary) {
                start.current = { x: e.clientX, y: e.clientY };
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              start.current = null;
            }}
            onPointerUp={(e) => {
              const p = start.current;
              start.current = null;
              if (!p || list.length < 2) return;
              const dx = e.clientX - p.x;
              if (
                Math.abs(dx) > 44 &&
                Math.abs(dx) > Math.abs(e.clientY - p.y) * 1.4
              )
                step(dx < 0 ? 1 : -1);
            }}
          >
            {near && <DemoDevicePreview demo={demo} device={device} />}
          </div>
          <div className="gallery-nav">
            <button
              disabled={list.length < 2}
              aria-label="Previous demo"
              onClick={() => step(-1)}
            >
              <ArrowLeft size={19} />
            </button>
            <span aria-live="polite">
              {pad(index + 1)} / {pad(list.length)}
              <span className="sr-only"> {demo.name}</span>
            </span>
            <button
              disabled={list.length < 2}
              aria-label="Next demo"
              onClick={() => step(1)}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
        <div className="gallery-info">
          <div key={slug}>
            <p className="studio-tag">Closely Studio Demo</p>
            <motion.h3 {...fade(0)}>{demo.name}</motion.h3>
            <p className="gallery-category">{demo.category}</p>
            <motion.p className="gallery-copy" {...fade(0.04)}>
              {demo.description}
            </motion.p>
            <ul>
              {demo.features.map((f, i) => (
                <motion.li key={f} {...fade(0.06 + 0.03 * i)}>
                  <Check size={17} />
                  {f}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="gallery-actions">
            <LiveLink demo={demo} />
            <Action
              label="I Want a Similar Website"
              style="primary"
              demo={demoEnquiry(demo)}
            />
          </div>
          <ShareDesign key={"share-" + slug} demo={demo} />
        </div>
      </div>
      <div
        ref={thumbs}
        className="gallery-thumbs"
        role="group"
        aria-label="Choose design"
      >
        {list.map((d) => (
          <button
            key={d.id}
            aria-pressed={slug === d.slug}
            onClick={() =>
              setSelection({
                slug: d.slug,
                filter,
              })
            }
          >
            <div className="thumb-slot">
              {near && (
                <Image
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                  src={d.desktopImage}
                  alt=""
                  width={1440}
                  height={900}
                  sizes="(max-width: 900px) 155px, 110px"
                />
              )}
            </div>
            <span>
              {d.name}
              <small>{d.filter}</small>
            </span>
          </button>
        ))}
      </div>
      {expanded && (
        <DemoPreviewDialog
          {...controls}
          demo={demo}
          close={() => {
            expand(false);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
