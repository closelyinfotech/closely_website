"use client";
import type { DemoEnquiry } from "@/data/demos";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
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
  const ref = useRef<HTMLDialogElement>(null);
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
          : label === "Home"
            ? "#home"
            : "";
  const content = (
    <>
      {label}
      {(style === "primary" || service) && <ArrowUpRight size={19} />}
    </>
  );
  if (url)
    return (
      <a
        className={style}
        href={url}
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
  return (
    <>
      <button className={style} onClick={() => ref.current?.showModal()}>
        {content}
      </button>
      <dialog
        data-service-id={demo?.serviceId ?? service?.id}
        data-demo-id={demo?.demoId}
        data-demo-name={demo?.demoName}
        data-demo-url={demo?.demoUrl}
        data-category={demo?.category}
        data-source={demo?.source}
        data-service-name={service?.title}
        aria-label={label}
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="p-8">
          <button
            className="float-right p-2"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <h2 className="text-2xl mb-4">
            {service || demo ? "Start a Project" : label}
          </h2>
          {service && (
            <p className="mb-3 text-[var(--aqua)]">{service.title}</p>
          )}
          {demo ? (
            <>
              Interested in a website like <strong>{demo.demoName}</strong>?
              Project enquiries will open when the studio launches.
            </>
          ) : contact ? (
            "Project enquiries will open when the studio launches."
          ) : (
            "Closely Info Tech is an independent digital design and development studio based in India."
          )}
        </div>
      </dialog>
    </>
  );
}
