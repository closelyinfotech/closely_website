import { Monitor, Smartphone, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { DecodedFrame, PreviewLink } from "../ui/DecodedFrame";
import { useEffect, useRef, useState, useLayoutEffect } from "react";
import type { Demo } from "@/data/demos";
export type Device = "desktop" | "mobile";
type Controls = { device: Device; setDevice: (d: Device) => void };
export function Devices({ device, setDevice }: Controls) {
  return (
    <div role="group" aria-label="Preview device" className="device-picker">
      {(["desktop", "mobile"] as const).map((d) => (
        <button
          key={d}
          aria-pressed={device === d}
          onClick={() => setDevice(d)}
        >
          {d === "desktop" ? <Monitor size={17} /> : <Smartphone size={17} />}
          {d === "desktop" ? "Desktop" : "Mobile"}
        </button>
      ))}
    </div>
  );
}
export function LiveLink({
  demo,
  expanded = false,
}: {
  demo: Demo;
  expanded?: boolean;
}) {
  return (
    <a
      className="gallery-link"
      href={demo.url}
      data-demo-view={demo.name}
      target="_blank"
      rel="noopener noreferrer"
    >
      {expanded ? "Open Live Website" : "Explore Live Demo"}
      <ArrowUpRight size={19} />
    </a>
  );
}
type Shot = { demo: Demo; device: Device; expanded: boolean };
function shotKey(shot: Shot) {
  return shot.demo.slug + "-" + shot.device + "-" + shot.expanded;
}
function DeviceFrame({ demo, device, expanded }: Shot) {
  const mobile = device === "mobile";
  const extended = expanded && !mobile && demo.scrollImage;
  return (
    <div className={"gallery-device " + device}>
      {!mobile && (
        <div className="gallery-browser" aria-hidden="true">
          <i />
          {new URL(demo.url).hostname}
        </div>
      )}
      <div className="gallery-display" tabIndex={extended ? 0 : undefined}>
        <Image
          loading="eager"
          src={extended || (mobile ? demo.mobileImage : demo.desktopImage)}
          alt={demo.name + " " + device + " website preview"}
          width={mobile ? 390 : 1440}
          height={mobile ? 844 : 900}
          sizes={
            mobile
              ? "(max-width: 640px) 48vw, 420px"
              : expanded
                ? "95vw"
                : "(max-width: 900px) 86vw, (max-width: 1620px) 52vw, 810px"
          }
          draggable={false}
        />
      </div>
    </div>
  );
}

export function DemoDevicePreview({
  demo,
  device,
  expanded = false,
}: Omit<Shot, "expanded"> & { expanded?: boolean }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState<Shot | null>(null);
  const target = { demo, device, expanded };
  const key = shotKey(target);
  // Keep the decoded DOM node mounted. Only the current target may replace it.
  const [outgoing, setOutgoing] = useState<Shot | null>(null);
  const slides =
    shown && shotKey(shown) !== key
      ? [shown, target]
      : outgoing
        ? [outgoing, target]
        : [target];
  useEffect(() => {
    if (!outgoing) return;
    const end = setTimeout(() => setOutgoing(null), 350);
    return () => clearTimeout(end);
  }, [outgoing]);
  const selected = useRef(key);
  useLayoutEffect(() => {
    selected.current = key;
  }, [key]);
  return (
    <div className="gallery-frame-area">
      {slides.map((shot) => {
        const id = shotKey(shot);
        return (
          <div
            key={id}
            className="gallery-slide"
            data-retiring={id !== key && id !== (shown && shotKey(shown))}
          >
            <DecodedFrame
              className="demo-art"
              hidden={id !== key}
              onSettled={() => {
                if (
                  selected.current === id &&
                  (!shown || shotKey(shown) !== id)
                ) {
                  setOutgoing(reduce ? null : shown);
                  setShown(shot);
                }
              }}
              fallback={
                <PreviewLink demo name={shot.demo.name} url={shot.demo.url} />
              }
            >
              <DeviceFrame {...shot} />
            </DecodedFrame>
          </div>
        );
      })}
    </div>
  );
}
export function DemoPreviewDialog({
  demo,
  device,
  setDevice,
  close,
}: Controls & { demo: Demo; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="gallery-dialog"
      aria-labelledby="expanded-title"
      onClose={(e) => {
        if (!e.currentTarget.open) close();
      }}
    >
      <div className="gallery-bar">
        <h3 id="expanded-title">{demo.name}</h3>
        <Devices device={device} setDevice={setDevice} />
        <button aria-label="Close preview" onClick={() => ref.current?.close()}>
          <X />
        </button>
      </div>
      <div
        className="gallery-enlarged"
        style={{ backgroundColor: demo.background }}
      >
        <DemoDevicePreview demo={demo} device={device} expanded />
      </div>
      <LiveLink demo={demo} expanded />
    </dialog>
  );
}
