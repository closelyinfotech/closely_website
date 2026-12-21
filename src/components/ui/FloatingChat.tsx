import { useEffect, useRef } from "react";
import WhatsApp from "./whatsapp";

export default function FloatingChat({ href }: { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const chat = ref.current,
      intro = document.querySelector(".studio-intro"),
      contact = document.getElementById("contact"),
      footer = document.querySelector("footer");
    if (!chat || !intro || !contact || !footer) return;
    const onscreen = new Set<Element>();
    const blocked = new Set<Element>();
    function update() {
      const show = !onscreen.size && !blocked.size;
      chat?.toggleAttribute("data-show", show);
    }
    const sections = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onscreen.add(entry.target);
        else onscreen.delete(entry.target);
        entry.target.toggleAttribute("data-away", !entry.isIntersecting);
      }
      update();
    });
    [intro, contact, footer].forEach((el) => sections.observe(el));
    // Clip the observer to the chat button's footprint; no scroll-time layout reads.
    let controls: IntersectionObserver;
    function measure() {
      controls?.disconnect();
      blocked.clear();
      const rect = chat!.getBoundingClientRect();
      const inset = [
        rect.top - 8,
        document.documentElement.clientWidth - rect.right - 8,
        document.documentElement.clientHeight - rect.bottom - 8,
        rect.left - 8,
      ];
      controls = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) blocked.add(entry.target);
            else blocked.delete(entry.target);
          }
          update();
        },
        {
          rootMargin: inset
            .map((n) => -Math.max(0, Math.floor(n)) + "px")
            .join(" "),
        },
      );
      document
        .querySelectorAll("main a,main button,main [tabindex],main input")
        .forEach((el) => controls.observe(el));
    }
    measure();
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of [...record.addedNodes, ...record.removedNodes]) {
          if (
            node instanceof Element &&
            (node.matches("button,a,[tabindex],input") ||
              node.querySelector("button,a,[tabindex],input"))
          ) {
            measure();
            return;
          }
        }
      }
    });
    const main = document.querySelector("main")!;
    changes.observe(main, { childList: true, subtree: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      controls.disconnect();
      changes.disconnect();
      sections.disconnect();
    };
  }, []);
  return (
    <a
      ref={ref}
      className="floating-chat"
      aria-label="Chat with us on WhatsApp"
      href={href}
    >
      <WhatsApp size={28} />
      <span aria-hidden>Chat with us</span>
    </a>
  );
}
