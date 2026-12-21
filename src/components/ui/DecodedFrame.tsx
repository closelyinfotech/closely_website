"use client";
import {
  useCallback,
  useRef,
  useState,
  useLayoutEffect,
  type ReactNode,
} from "react";

export function useNearby<T extends HTMLElement>() {
  const [near, setNear] = useState(false);
  const ref = useCallback((el: T | null) => {
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setNear(true);
        }
      },
      { rootMargin: "720px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, near] as const;
}

// Observe the actual responsive candidate in the DOM, including warm-cache hits.
export function waitForImage(
  img: HTMLImageElement,
  signal: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    let version = 0;
    function fail() {
      if (!signal.aborted) reject(new Error("Screenshot unavailable"));
    }
    async function loaded() {
      const request = ++version;
      const source = img.currentSrc;
      if (!img.naturalWidth) {
        fail();
        return;
      }
      try {
        await img.decode?.();
      } catch {
        if (signal.aborted || request !== version) return;
        if (source === img.currentSrc) {
          fail();
          return;
        }
      }
      if (signal.aborted || request !== version) return;
      if (source !== img.currentSrc) {
        if (img.complete) void loaded();
        return;
      }
      if (img.naturalWidth) resolve();
      else fail();
    }
    img.addEventListener("load", loaded, { signal });
    img.addEventListener("error", fail, { signal });
    if (img.complete) void loaded();
  });
}

export function DecodedFrame({
  children,
  className,
  fallback,
  onSettled,
  hidden = false,
}: {
  children: ReactNode;
  className: string;
  fallback: ReactNode;
  onSettled?: (success: boolean) => void;
  hidden?: boolean;
}) {
  const [status, setStatus] = useState<"pending" | "ready" | "failed">(
    "pending",
  );
  const notify = useRef(onSettled);
  useLayoutEffect(() => {
    notify.current = onSettled;
  });
  const attach = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const controller = new AbortController();
    const images = Array.from(
      el.querySelectorAll<HTMLImageElement>("img:not([data-optional])"),
    );
    const timeout = window.setTimeout(() => finish(false), 30000);
    controller.signal.addEventListener(
      "abort",
      () => window.clearTimeout(timeout),
      { once: true },
    );
    function finish(ok: boolean) {
      if (controller.signal.aborted) return;
      controller.abort();
      setStatus(ok ? "ready" : "failed");
      notify.current?.(ok);
    }
    Promise.all(images.map((img) => waitForImage(img, controller.signal))).then(
      () => finish(true),
      () => finish(false),
    );
    return () => controller.abort();
  }, []);
  return (
    <div
      className={className}
      ref={attach}
      onErrorCapture={(event) => {
        // A later responsive candidate can fail after a successful initial load.
        if (
          status === "ready" &&
          event.target instanceof HTMLImageElement &&
          !event.target.hasAttribute("data-optional")
        ) {
          setStatus("failed");
          notify.current?.(false);
        }
      }}
      data-frame={status}
      inert={hidden || status === "pending"}
    >
      {status === "failed" ? fallback : children}
    </div>
  );
}
export function PreviewLink({
  url,
  name,
  demo = false,
}: {
  url: string;
  name: string;
  demo?: boolean;
}) {
  return (
    <a
      className="preview-recovery"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-demo-view={demo ? name : undefined}
      data-project-view={demo ? undefined : ""}
    >
      Visit {name} ↗
    </a>
  );
}
