import { Monitor, Smartphone, ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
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
const frames = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 42,
    y: dir ? 0 : 10,
    scale: 0.965,
  }),
  shown: { opacity: 1, x: 0, y: 0, scale: 1 },
  exit: (dir: number) => ({
    opacity: 0,
    x: -dir * 42,
    y: dir ? 0 : -10,
    scale: 0.965,
  }),
};
export function DemoDevicePreview({
  demo,
  device,
  direction = 0,
  expanded = false,
}: {
  demo: Demo;
  device: Device;
  direction?: number;
  expanded?: boolean;
}) {
  const reduce = useReducedMotion();
  const mobile = device === "mobile";
  const extended = expanded && !mobile && demo.scrollImage;
  return (
    <div className="gallery-frame-area">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={demo.slug + device}
          custom={direction}
          className="gallery-slide"
          variants={frames}
          initial={reduce ? false : "enter"}
          animate="shown"
          exit={reduce ? undefined : "exit"}
          transition={{
            duration: reduce ? 0 : 0.44,
            ease: [0.22, 0.75, 0.28, 1],
          }}
        >
          <div className={"gallery-device " + device}>
            {!mobile && (
              <div className="gallery-browser" aria-hidden="true">
                <i />
                {new URL(demo.url).hostname}
              </div>
            )}
            <div
              className="gallery-display"
              tabIndex={extended ? 0 : undefined}
            >
              <Image
                src={
                  extended || (mobile ? demo.mobileImage : demo.desktopImage)
                }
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
        </motion.div>
      </AnimatePresence>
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
