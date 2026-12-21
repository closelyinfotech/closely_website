"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { PublicTestimonial } from "@/types/testimonial";

export default function StoryViewer({
  stories,
  preview,
}: {
  stories: PublicTestimonial[];
  preview?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const start = useRef<{ x: number; y: number } | null>(null);
  const story = stories[index];
  if (!story) return null;
  const move = (by: number) =>
    setIndex((i) => (i + by + stories.length) % stories.length);
  const rating = story.approvedRating;
  return (
    <section
      id="testimonials"
      aria-labelledby="story-heading"
      className="wrap stories"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      {preview && (
        <p className="preview-banner">{preview}</p>
      )}
      <p className="work-index">07 / CLIENT STORIES</p>
      <h2 id="story-heading">
        In their own words<b>.</b>
      </h2>
      <p>Hear from the people who trusted us to bring their ideas online.</p>
      <div
        className="story-swipe"
        aria-live="polite"
        aria-atomic="true"
        onPointerDown={(e) => {
          if (e.isPrimary && !(e.target as Element).closest("a")) {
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
          if (!p) return;
          const dx = e.clientX - p.x;
          if (
            Math.abs(dx) > 48 &&
            Math.abs(dx) > 1.5 * Math.abs(e.clientY - p.y)
          )
            move(dx < 0 ? 1 : -1);
        }}
      >
        <motion.div
          key={story.id}
          className="story-content"
          initial={reduce ? false : { opacity: 0.2, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.32 }}
        >
          <figure>
            <span aria-hidden="true">“</span>
            <blockquote>{story.approvedTestimonial}</blockquote>
            {rating != null && (
              <p className="story-rating">
                <Star aria-hidden="true" size={17} fill="var(--gold)" />
                {rating} / 5
              </p>
            )}
            <figcaption>
              <strong>{story.approvedDisplayName || "Anonymous"}</strong>
              {story.approvedProfession && <p>{story.approvedProfession}</p>}
            </figcaption>
          </figure>
          {(story.approvedProjectImage || story.approvedProjectUrl) && (
            <div className="story-project">
              {story.approvedProjectCategory && (
                <p>{story.approvedProjectCategory}</p>
              )}
              {story.approvedProjectImage && (
                <Image
                  src={story.approvedProjectImage}
                  loading={preview ? "eager" : "lazy"}
                  width={1440}
                  height={900}
                  sizes="(max-width:900px) 89vw, 630px"
                  alt={story.approvedProjectCategory ? story.approvedProjectCategory + " website preview" : "Project website preview"}
                  draggable={false}
                />
              )}
              {story.approvedProjectUrl && (
                <a
                  href={story.approvedProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Project <ArrowUpRight size={18} />
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
      {stories.length > 1 && (
        <div className="story-controls">
          <button aria-label="Previous story" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(stories.length).padStart(2, "0")}
          <button aria-label="Next story" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
}
