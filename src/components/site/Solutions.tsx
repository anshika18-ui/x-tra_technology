"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import computers from "@/assets/renders/computers.webp";
import meeting from "@/assets/renders/meeting.webp";
import network from "@/assets/renders/network.webp";
import printing from "@/assets/renders/printing.webp";
import security from "@/assets/renders/security.webp";
import servers from "@/assets/renders/servers.webp";
import { solutions, type Solution, type SolutionSlug } from "@/data/site";
import { AskLink, SolutionLink, useEnquiry } from "./EnquiryProvider";
import { ArrowIcon, PlusIcon } from "./icons";

const pictures: Record<SolutionSlug, StaticImageData> = {
  "laptops-desktops": computers,
  "servers-storage": servers,
  "networking-fibre": network,
  cybersecurity: security,
  "printing-scanning": printing,
  "meeting-rooms": meeting,
};

export function Solutions() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLUListElement>(null);

  // The solution crossing the middle of the screen owns the picture.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(solutions.findIndex((s) => s.slug === entry.target.id));
      },
      { rootMargin: "-50% 0px -50%" }
    );
    for (const article of list.current?.children ?? []) seen.observe(article);
    return () => seen.disconnect();
  }, []);

  // On phones the bar scrolls sideways: keep the current name in view.
  useEffect(() => {
    const row = bar.current;
    const item = row?.children[active] as HTMLElement | undefined;
    if (!row || !item) return;
    row.scrollTo({
      left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <section id="solutions" className="solutions">
      <h2 className="sr-only">What we supply</h2>
      <nav aria-label="Solutions" className="solution-bar">
        <ul ref={bar}>
          {solutions.map((solution, i) => (
            <li key={solution.slug}>
              <SolutionLink
                slug={solution.slug}
                aria-current={active === i ? "true" : undefined}
              >
                {solution.short}
              </SolutionLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="solution-columns">
        <div ref={list}>
          {solutions.map((solution) => (
            <Article key={solution.slug} solution={solution} />
          ))}
        </div>
        <div className="solution-stage" aria-hidden="true">
          <div>
            {solutions.map((solution, i) => (
              <Image
                key={solution.slug}
                src={pictures[solution.slug]}
                alt=""
                data-state={
                  i === active ? "on" : i < active ? "before" : "after"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Article({ solution }: { solution: Solution }) {
  const { pick } = useEnquiry();
  const chosen = pick?.product.solution === solution.slug ? pick : null;
  return (
    <article
      id={solution.slug}
      tabIndex={-1}
      aria-labelledby={`${solution.slug}-title`}
      className="solution"
    >
      <Image
        src={pictures[solution.slug]}
        alt={solution.image}
        className="solution-inline"
      />
      <div className="solution-copy">
        <h3 id={`${solution.slug}-title`} className="display">
          {solution.name}
        </h3>
        <p className="lead">{solution.summary}</p>
        <ul className="solution-items">
          {solution.items.map((item) => (
            <li key={item.name}>
              <details name={solution.slug}>
                <summary>
                  {item.name}
                  <PlusIcon />
                </summary>
                <p>
                  {item.text}{" "}
                  <AskLink topic={item.topic} className="link">
                    Ask about this
                    <span className="sr-only">: {item.name}</span>
                  </AskLink>
                </p>
              </details>
            </li>
          ))}
        </ul>
        <AskLink
          topic={chosen?.product.topic ?? solution.name}
          className="btn btn-primary"
        >
          {chosen ? `Ask about ${chosen.product.topic}` : "Get a quote"}
          {!chosen && <span className="sr-only"> for {solution.name}</span>}
          <ArrowIcon />
        </AskLink>
      </div>
    </article>
  );
}
