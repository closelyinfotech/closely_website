"use client";
import WhatsApp from "../ui/whatsapp";
import Instagram from "../ui/instagram";
import FloatingChat from "../ui/FloatingChat";
import { listenForEvents } from "@/config/events";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { contact, enquiry } from "@/config/contact";

const services = [
  ["portfolio", "Personal Portfolios"],
  ["business-website", "Business Websites"],
  ["ecommerce", "E-Commerce"],
  ["web-application", "Custom Development"],
];
const pages = [
  ["home", "Home"],
  ["services", "Services"],
  ["work", "Our Work"],
  ["demos", "Demo Collection"],
  ["about", "About Us"],
  ["contact", "Contact"],
];
export default function ContactFooter() {
  const [topic, setTopic] = useState("");
  useEffect(() => {
    function update(e: Event) {
      setTopic((e as CustomEvent<string>).detail);
    }
    window.addEventListener("closely:enquiry", update);
    return () => window.removeEventListener("closely:enquiry", update);
  }, []);
  useEffect(listenForEvents, []);
  const links = enquiry(topic);
  const channels = [
    ["WhatsApp", links.whatsapp, WhatsApp],
    ["Email", links.email, Mail],
    ["Instagram", links.instagram, Instagram],
  ] as const;
  return (
    <>
      <FloatingChat href={links.whatsapp} />
      <section
        id="contact"
        className="ending"
        aria-labelledby="contact-heading"
      >
        <svg
          aria-hidden
          className="threads"
          viewBox="0 0 1440 480"
          preserveAspectRatio="xMidYMid slice"
        >
          {[0, 1].map((side) => (
            <g
              key={side}
              transform={side ? "translate(1440 480) rotate(180)" : undefined}
            >
              <path d="M-10 80 140 165 255 54 340 182 140 165 80 330 310 405 340 182 80 330 -10 260 140 165 310 405 440 465" />
              {[
                [140, 165],
                [255, 54],
                [340, 182],
                [80, 330],
                [310, 405],
              ].map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r="4" />
              ))}
            </g>
          ))}
        </svg>
        <div className="wrap">
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-heading">
            Let&apos;s build something <span>together</span>
            <b>.</b>
          </h2>
          <p className="intro-text">
            Have an idea in mind? Tell us about it and let&apos;s explore
            what&apos;s possible.
          </p>
          {topic && (
            <p className="topic" aria-live="polite">
              {topic}
            </p>
          )}
          <div className="contact-actions">
            {links.whatsapp && (
              <a className="primary" href={links.whatsapp}>
                <WhatsApp size={19} />
                Chat on WhatsApp
              </a>
            )}
            {links.email && (
              <a
                className={links.whatsapp ? "secondary" : "primary"}
                href={links.email}
              >
                <Mail size={19} />
                Send an Email
              </a>
            )}
          </div>
          <div className="channels">
            {links.whatsapp && (
              <a href={links.whatsapp}>
                <WhatsApp />+
                {contact.whatsapp.replace(
                  /^(\d{2})(\d{5})(\d{5})$/,
                  "$1 $2 $3",
                )}
              </a>
            )}
            {links.email && (
              <a href={links.email}>
                <Mail size={19} />
                {contact.email}
              </a>
            )}
            {links.instagram && (
              <a href={links.instagram}>
                <Instagram />@{contact.instagram}
              </a>
            )}
            <span>
              <MapPin size={19} />
              {contact.location}
            </span>
          </div>
        </div>
      </section>
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <a href="#home">
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={204}
                  height={51}
                />
              </a>
              <p>
                An independent digital studio creating websites and digital
                experiences for individuals and businesses.
              </p>
            </div>
            <div>
              <h3>Explore</h3>
              {pages.map(([id, label]) => (
                <a
                  key={id}
                  href={"#" + id}
                  onClick={() => {
                    if (id === "contact") {
                      setTopic("");
                    }
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
            <div>
              <h3>Services</h3>
              {services.map(([id, label]) => (
                <a
                  key={id}
                  href={"#select-" + id}
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("closely:service", { detail: id }),
                    )
                  }
                >
                  {label}
                </a>
              ))}
            </div>
            <div className="connect">
              <h3>Connect</h3>
              {channels.map(([label, url, Icon]) =>
                url ? (
                  <a key={label} href={url}>
                    <Icon size={19} />
                    {label}
                  </a>
                ) : null,
              )}
              {!channels.some(([, url]) => url) && (
                <a href="#contact">Get in touch</a>
              )}
              <span>
                <MapPin size={19} />
                {contact.location}
              </span>
            </div>
          </div>
          <div className="copyright">
            <p>
              © {new Date().getFullYear()} Closely Info Tech. All rights
              reserved.
            </p>
            <a href="#home" aria-label="Back to top">
              <ArrowUp size={19} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
