"use client";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { site } from "@/config/site";
export default function Action({
  label,
  style = "",
}: {
  label: string;
  style?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const contact = ["Contact", "Start a Project", "Let's Talk"].includes(label);
  const work = label === "Our Work" || label === "Explore Our Work";
  const url = contact
    ? site.contactUrl
    : work
      ? "#work"
      : label === "Home"
        ? "#home"
        : "";
  const content = (
    <>
      {label}
      {style === "primary" && <ArrowUpRight size={19} />}
    </>
  );
  if (url)
    return (
      <a className={style} href={url}>
        {content}
      </a>
    );
  return (
    <>
      <button className={style} onClick={() => ref.current?.showModal()}>
        {content}
      </button>
      <dialog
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
          <h2 className="text-2xl mb-4">{label}</h2>
          {contact
            ? "Project enquiries will open when the studio launches."
            : label === "Services"
              ? "We offer portfolios, business websites, online stores, custom applications, redesigns and ongoing support."
              : label === "About Us"
                ? "Closely Info Tech is an independent digital design and development studio based in India."
                : "Our full collection is coming soon. The four designs on this page are studio concepts."}
        </div>
      </dialog>
    </>
  );
}
