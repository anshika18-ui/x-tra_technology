"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { officeSteps } from "@/data/site";

/**
 * All scroll-driven motion on the page. Nothing is pinned or slowed down:
 * sections use CSS `position: sticky`, and this only reads the scroll position.
 * Visitors who prefer reduced motion never run any of it.
 */
export function ScrollScenes() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      hero();
      const stopOffice = office();
      process();
      brands();
      drift();
      return () => {
        stopOffice?.();
        context.revert();
      };
    });
    return () => media.revert();
  }, []);
  return null;
}

/** The camera eases into the rack as the first screen leaves. */
function hero() {
  const scene = document.querySelector('[data-scene="hero"]');
  if (!scene) return;
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to("[data-hero-picture]", { yPercent: 12, scale: 1.12 }, 0)
    .to("[data-hero-copy]", { yPercent: -14, opacity: 0 }, 0);
}

/** Each connection draws itself, then its device lights up. */
function office() {
  const scene = document.querySelector<HTMLElement>('[data-scene="office"]');
  if (!scene) return;
  const count = officeSteps.length;
  const cables = [...scene.querySelectorAll<SVGGElement>("[data-cable]")];
  const labels = [...scene.querySelectorAll<HTMLElement>("[data-label]")];
  const lights = [...scene.querySelectorAll<SVGElement>("[data-light]")];
  const copies = [...scene.querySelectorAll<HTMLElement>("[data-copy]")];
  const rail = [...scene.querySelectorAll<HTMLElement>("[data-go]")];

  const draw = (progress: number) => {
    const at = progress * count;
    const step = Math.min(count - 1, Math.floor(at));
    scene.dataset.step = String(step);
    for (const cable of cables) {
      // Drawn in the first part of its step, so there is time to look at it.
      const drawn = gsap.utils.clamp(
        0,
        1,
        (at - Number(cable.dataset.cable)) * 1.8 + 0.15
      );
      cable.style.setProperty("--drawn", drawn.toFixed(3));
      cable.toggleAttribute("data-live", drawn === 1);
    }
    for (const part of [...labels, ...lights])
      part.toggleAttribute(
        "data-on",
        at >= Number(part.dataset.label ?? part.dataset.light) + 0.3
      );
    for (const copy of copies)
      copy.dataset.state =
        Number(copy.dataset.copy) === step
          ? "on"
          : Number(copy.dataset.copy) < step
            ? "before"
            : "after";
    rail.forEach((button, i) => {
      button.style.setProperty(
        "--fill",
        gsap.utils.clamp(0, 1, at - i).toFixed(3)
      );
      if (i === step) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
  };

  const trigger = ScrollTrigger.create({
    trigger: scene,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => draw(self.progress),
    onRefresh: (self) => draw(self.progress),
  });
  draw(trigger.progress);

  const go = (event: Event) => {
    const i = Number((event.currentTarget as HTMLElement).dataset.go);
    const span = trigger.end - trigger.start;
    window.scrollTo({ top: trigger.start + (span * (i + 0.65)) / count });
  };
  rail.forEach((button) => button.addEventListener("click", go));
  return () => {
    rail.forEach((button) => button.removeEventListener("click", go));
    // Back to the still version: everything connected.
    cables.forEach((cable) => cable.style.removeProperty("--drawn"));
    delete scene.dataset.step;
  };
}

/** The line in About runs from step to step as it is read. */
function process() {
  const list = document.querySelector<HTMLElement>('[data-scene="process"]');
  if (!list) return;
  const steps = [...list.children];
  const draw = (progress: number) => {
    list.style.setProperty("--line", progress.toFixed(4));
    steps.forEach((step, i) =>
      step.toggleAttribute("data-on", progress >= i / steps.length + 0.01)
    );
  };
  ScrollTrigger.create({
    trigger: list,
    start: "top 88%",
    end: "bottom 62%",
    onUpdate: (self) => draw(self.progress),
    onRefresh: (self) => draw(self.progress),
  });
}

/** Logos settle into the row one after another. */
function brands() {
  gsap.from("[data-brands] > li", {
    y: 22,
    autoAlpha: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.07,
    scrollTrigger: { trigger: "[data-brands]", start: "top 88%", once: true },
  });
}

/** A slow drift inside the photograph frame. */
function drift() {
  gsap.fromTo(
    "[data-drift]",
    { yPercent: -7 },
    {
      yPercent: 7,
      ease: "none",
      scrollTrigger: {
        trigger: "[data-drift]",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );
}
