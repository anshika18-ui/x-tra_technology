"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/xtra-logo.png";
import { company } from "@/data/site";
import { AskLink } from "./EnquiryProvider";
import { MenuIcon, PhoneIcon } from "./icons";
import { navigation } from "./navigation";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState<string>();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Underline the section crossing the middle of the screen.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          if (entry.isIntersecting) setCurrent(href);
          else setCurrent((now) => (now === href ? undefined : now));
        }
      },
      { rootMargin: "-45% 0px -55%" }
    );
    for (const { href } of navigation) {
      const section = document.querySelector(href);
      if (section) seen.observe(section);
    }
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <header
      ref={header}
      className="on-blue sticky top-0 z-30 bg-deep text-white"
    >
      <div className="flex h-(--header) items-stretch justify-between">
        {/* The logo keeps its white ground, which ends in the logo's own curve. */}
        <a
          href="#top"
          className="logo-plate relative flex items-center bg-white pr-1 pl-(--gutter) lg:pr-3"
        >
          <Image
            src={logo}
            alt={`${company.name}, home`}
            className="h-auto w-[132px] sm:w-[172px] lg:w-[212px]"
            priority
          />
          <svg
            viewBox="0 0 100 80"
            preserveAspectRatio="none"
            className="absolute top-0 left-[calc(100%-1px)] h-full w-9 fill-white sm:w-16 lg:w-24"
            aria-hidden="true"
          >
            <path d="M0 0H100C58 4 46 80 0 80Z" />
          </svg>
        </a>

        <div className="flex items-center gap-1 pr-(--gutter) sm:gap-3 lg:gap-6">
          <nav aria-label="Main" className="hidden h-full lg:block">
            <ul className="flex h-full">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={current === item.href ? "true" : undefined}
                    className="nav-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={company.phone.href}
            className="flex min-h-11 items-center gap-2 rounded-sm px-2 font-bold lg:hidden xl:flex"
          >
            <PhoneIcon />
            <span className="xl:hidden">Call</span>
            <span className="max-xl:sr-only">{company.phone.display}</span>
          </a>
          <AskLink className="btn btn-white hidden min-h-12! py-2! md:inline-flex">
            Request a quote
          </AskLink>
          <button
            ref={toggle}
            type="button"
            className="-mr-2.5 flex size-11 items-center justify-center rounded-sm lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <MenuIcon open={menuOpen} />
            <span className="sr-only">{menuOpen ? "Close menu" : "Menu"}</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full bg-deep pb-2 lg:hidden"
      >
        <ul className="wrap pt-2">
          {navigation.map((item) => (
            <li key={item.href} className="border-b border-white/25">
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-14 items-center text-2xl font-bold tracking-tight"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="wrap py-5">
          <AskLink
            onClick={() => setMenuOpen(false)}
            className="btn btn-white w-full"
          >
            Request a quote
          </AskLink>
        </div>
      </nav>
    </header>
  );
}
