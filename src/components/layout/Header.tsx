"use client";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Action from "../ui/Action";
import { site } from "@/config/site";
export default function Header() {
  const [scrolled, set] = useState(false);
  const [current, setCurrent] = useState("Home");
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const sections = [
      "contact",
      "faq",
      "about",
      "why-closely",
      "demos",
      "services",
      "work",
    ].map((id) => document.getElementById(id));
    const update = () => {
      set(window.scrollY > 8);
      const line = Math.max(
        innerHeight * 0.3,
        (document.querySelector("header")?.offsetHeight ?? 0) + 2,
      );
      const active = sections.find(
        (el) => el && el.getBoundingClientRect().top <= line,
      );
      setCurrent(
        active?.id === "contact"
          ? "Contact"
          : active?.id === "faq"
            ? ""
            : active?.id === "about"
              ? "About Us"
              : active?.id === "why-closely"
                ? ""
                : active?.id === "demos"
                  ? "Live Demos"
                  : active?.id === "services"
                    ? "Services"
                    : active
                      ? "Our Work"
                      : "Home",
      );
    };
    const resize = () => {
      update();
      if (innerWidth >= 1024) menu.current?.close();
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, []);
  const links = site.links.map((label) => (
    <Action
      key={label}
      label={label}
      style="link"
      current={label === current}
    />
  ));
  return (
    <header className={scrolled ? "scrolled" : ""}>
      <div className="wrap flex items-center justify-between">
        <a href="#home">
          <Image
            src={site.logo}
            alt={site.name}
            width={220}
            height={55}
            loading="eager"
            fetchPriority="high"
          />
        </a>
        <nav className="hidden lg:flex">{links}</nav>
        <div className="hidden lg:block">
          <Action label="Start a Project" style="primary" />
        </div>
        <button
          aria-label="Open menu"
          aria-haspopup="dialog"
          className="lg:hidden p-3"
          onClick={() => menu.current?.showModal()}
        >
          <Menu />
        </button>
        <dialog className="mobile" aria-label="Navigation" ref={menu}>
          <button
            className="p-3 self-end"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X />
          </button>
          <nav
            className="flex flex-col"
            onClick={(e) => {
              if ((e.target as Element).closest("a")) menu.current?.close();
            }}
          >
            {links}
            <Action label="Start a Project" style="primary" />
          </nav>
        </dialog>
      </div>
    </header>
  );
}
