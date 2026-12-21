"use client";
import { lazy, Suspense, useSyncExternalStore, type ReactNode } from "react";
const Samples = lazy(() => import("./FeedbackSamples"));
function listen(update: () => void) {
  window.addEventListener("popstate", update);
  return () => window.removeEventListener("popstate", update);
}
export default function Feedback({ children }: { children: ReactNode }) {
  const preview = useSyncExternalStore(
    listen,
    () => new URLSearchParams(location.search).get("preview") === "feedback",
    () => false,
  );
  return preview ? (
    <Suspense fallback={null}>
      <Samples />
    </Suspense>
  ) : (
    children
  );
}
