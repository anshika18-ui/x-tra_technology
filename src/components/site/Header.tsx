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
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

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
      className="sticky top-0 z-30 border-b border-rule bg-white"
    >
      <div className="wrap flex h-(--header) items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#top"
          className="flex min-h-11 items-center justify-self-start"
        >
          <Image
            src={logo}
            alt={`${company.name}, home`}
            className="h-auto w-[136px] sm:w-[164px] lg:w-[188px]"
            priority
          />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-sm px-4 text-base font-semibold text-ink transition-colors hover:text-deep"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 justify-self-end sm:gap-2">
          <AskLink className="btn btn-primary hidden min-h-11! px-5! py-2! text-base md:inline-flex">
            Request a quote
          </AskLink>
          <a
            href={company.phone.href}
            className="flex min-h-11 items-center gap-2 rounded-sm px-3 text-base font-bold text-deep lg:hidden"
          >
            <PhoneIcon />
            Call
            <span className="sr-only"> {company.phone.display}</span>
          </a>
          <button
            ref={toggle}
            type="button"
            className="-mr-2.5 flex size-11 items-center justify-center rounded-sm text-ink lg:hidden"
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
        className="absolute inset-x-0 top-full border-b border-rule bg-white shadow-[0_16px_24px_-16px_rgb(11_24_44/0.2)] lg:hidden"
      >
        <ul className="wrap pt-2">
          {navigation.map((item) => (
            <li key={item.href} className="border-b border-rule">
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-14 items-center text-xl font-bold tracking-tight text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="wrap py-5">
          <AskLink
            onClick={() => setMenuOpen(false)}
            className="btn btn-primary w-full"
          >
            Request a quote
          </AskLink>
        </div>
      </nav>
    </header>
  );
}
