"use client";
import type { DemoEnquiry } from "@/data/demos";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import type { ServiceContext } from "@/types/service";
export default function Action({
  label,
  style = "",
  current,
  service,
  demo,
}: {
  label: string;
  style?: string;
  current?: boolean;
  service?: ServiceContext;
  demo?: DemoEnquiry;
}) {
  const contact =
    !!demo ||
    !!service ||
    ["Contact", "Start a Project", "Let's Talk"].includes(label);
  const work = label === "Our Work" || label === "Explore Our Work";
  const url = contact
    ? site.contactUrl
    : work
      ? "#work"
      : label === "Services"
        ? "#services"
        : label === "Live Demos"
          ? "#demos"
          : label === "About Us"
            ? "#about"
            : label === "Home"
              ? "#home"
              : "";
  const content = (
    <>
      {label}
      {(style === "primary" || service) && <ArrowUpRight size={19} />}
    </>
  );
  if (!url) return null;
  return (
    <a
      className={style}
      href={url}
      onClick={
        contact
          ? () =>
              window.dispatchEvent(
                new CustomEvent("closely:enquiry", {
                  detail: demo
                    ? demo.demoName + " · " + demo.category
                    : (service?.title ?? ""),
                }),
              )
          : undefined
      }
      aria-current={current ? "location" : undefined}
      data-service-id={demo?.serviceId ?? service?.id}
      data-demo-id={demo?.demoId}
      data-demo-name={demo?.demoName}
      data-demo-url={demo?.demoUrl}
      data-category={demo?.category}
      data-source={demo?.source}
      data-service-name={service?.title}
    >
      {content}
    </a>
  );
}
