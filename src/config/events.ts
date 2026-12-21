// In-memory events only. No persistence, third-party scripts or network transport.
type EventName =
  | "whatsapp_click"
  | "email_click"
  | "instagram_click"
  | "project_view"
  | "demo_view"
  | "demo_enquiry"
  | "service_enquiry"
  | "contact_click";
const keys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;
type Context = { demo?: string; service?: string };
export type StudioEvent = Context & {
  name: EventName;
  campaign: Partial<Record<(typeof keys)[number], string>>;
};

function campaignTags() {
  const params = new URLSearchParams(location.search);
  const tags: StudioEvent["campaign"] = {};
  for (const key of keys) {
    const value = params.get(key);
    // Campaign codes only. Ignore free text, emails, long numbers and opaque IDs.
    if (
      value &&
      /^[a-z][a-z0-9_-]{0,47}$/i.test(value) &&
      !/[0-9]{6}|[a-f0-9]{16}/i.test(value)
    )
      tags[key] = value;
  }
  return tags;
}

export function listenForEvents() {
  let context: Context = {};
  function emit(name: EventName, details: Context = {}) {
    window.dispatchEvent(
      new CustomEvent<StudioEvent>("closely:analytics", {
        detail: { name, ...details, campaign: campaignTags() },
      }),
    );
  }
  function click(e: MouseEvent) {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    if (!link) return;
    const { demoView, demoName, serviceName, projectView } = link.dataset;
    if (demoView)
      return emit("demo_view", { demo: demoView, service: serviceName });
    if (projectView !== undefined) return emit("project_view");
    if (link.getAttribute("href") === "#contact") {
      context = { demo: demoName, service: serviceName };
      return emit(
        demoName
          ? "demo_enquiry"
          : serviceName
            ? "service_enquiry"
            : "contact_click",
        context,
      );
    }
    if (link.hostname === "wa.me") emit("whatsapp_click", context);
    else if (link.protocol === "mailto:") emit("email_click", context);
    else if (link.hostname === "www.instagram.com")
      emit("instagram_click", context);
  }
  document.addEventListener("click", click);
  return () => document.removeEventListener("click", click);
}
