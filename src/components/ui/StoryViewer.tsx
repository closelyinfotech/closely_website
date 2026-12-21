"use client";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import { motion, useReducedMotion, useInView } from "motion/react";
import type { PublicTestimonial } from "@/types/testimonial";

const wide = "(min-width: 1024px)";
function listen(update: () => void) {
  const media = matchMedia(wide);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}
function Card({
  story,
  preview,
}: {
  story: PublicTestimonial;
  preview: boolean;
}) {
  const name = story.approvedDisplayName || "Anonymous";
  return (
    <article className="quote-card">
      <div className="quote-top">
        <span aria-hidden>“</span>
        {preview && <strong>Sample content</strong>}
      </div>
      <blockquote>{story.approvedTestimonial}</blockquote>
      {story.approvedRating && (
        <div
          className="stars"
          aria-label={story.approvedRating + " out of 5 stars"}
        >
          {Array.from({ length: Math.round(story.approvedRating) }, (_, i) => (
            <Star key={i} size={15} fill="currentColor" aria-hidden />
          ))}
        </div>
      )}
      <div className="byline">
        <span aria-hidden>
          {name
            .split(/\s+/)
            .slice(0, 2)
            .map((n) => n[0])
            .join("")}
        </span>
        <div>
          <strong>{name}</strong>
          <p>{story.approvedProfession}</p>
        </div>
      </div>
      <p className="category">{story.approvedProjectCategory}</p>
      {story.approvedProjectImage && (
        <Image
          src={story.approvedProjectImage}
          alt=""
          width={320}
          height={180}
        />
      )}
      {story.approvedProjectUrl && (
        <a
          href={story.approvedProjectUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Project ↗
        </a>
      )}
    </article>
  );
}
export default function StoryViewer({
  stories,
  preview,
}: {
  stories: PublicTestimonial[];
  preview?: string;
}) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);
  const start = useRef<{ x: number; y: number } | null>(null);
  const desktop = useSyncExternalStore(
    listen,
    () => matchMedia(wide).matches,
    () => false,
  );
  const count = stories.length;
  const playing =
    visible && !hover && !focus && !paused && !reduced && count > 1;
  useEffect(() => {
    if (preview && location.hash === "#testimonials")
      section.current?.scrollIntoView({ behavior: "instant" });
  }, [preview]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 8000);
    return () => clearInterval(timer);
  }, [playing, count]);
  function move(delta: number) {
    setIndex((i) => (i + delta + count) % count);
  }
  if (!count) return null;
  return (
    <section
      id="testimonials"
      className="ending"
      aria-labelledby="story-heading"
      aria-roledescription="carousel"
      ref={section}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="wrap">
        <p className="eyebrow">
          {preview ? "Client stories · Preview" : "Client stories"}
        </p>
        <h2 id="story-heading">
          {preview ? (
            <>
              Sample <span>testimonials</span>
            </>
          ) : (
            <>
              Kind words from <span>our clients</span>
            </>
          )}
          <b>.</b>
        </h2>
        {!preview && (
          <p className="intro-text">
            Every project starts with a conversation. Here&apos;s what our
            clients have to say about working with us.
          </p>
        )}
        {preview && <p className="sample-note">{preview}</p>}
        <div
          className="quotes"
          aria-live={playing ? "off" : "polite"}
          onTouchStart={(e) => {
            const t = e.touches[0];
            start.current = { x: t.clientX, y: t.clientY };
            setHover(true);
          }}
          onTouchCancel={() => {
            start.current = null;
            setHover(false);
          }}
          onTouchEnd={(e) => {
            setHover(false);
            const t = e.changedTouches[0],
              s = start.current;
            start.current = null;
            if (!s) return;
            const dx = t.clientX - s.x;
            if (Math.abs(dx) > Math.max(42, Math.abs(t.clientY - s.y)))
              move(dx < 0 ? 1 : -1);
          }}
        >
          {Array.from({ length: Math.min(desktop ? 3 : 1, count) }, (_, i) => {
            const story = stories[(index + i) % count];
            return (
              <motion.div
                key={story.id + "-" + i}
                initial={reduced ? false : { opacity: 0.35, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduced ? 0 : 0.38 }}
              >
                <Card story={story} preview={!!preview} />
              </motion.div>
            );
          })}
        </div>
        {count > 1 && (
          <div className="pager">
            <button aria-label="Previous story" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            {stories.map((story, i) => (
              <button
                className="dot"
                key={story.id}
                aria-label={"Show story " + (i + 1)}
                aria-current={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
            <button aria-label="Next story" onClick={() => move(1)}>
              <ArrowRight />
            </button>
            {!reduced && (
              <button
                aria-label={
                  paused
                    ? "Enable automatic transitions"
                    : "Pause automatic transitions"
                }
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
