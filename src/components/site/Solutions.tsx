"use client";

import { type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  solutions,
  topics,
  type Solution,
  type SolutionSlug,
} from "@/data/site";
import { AskLink, useEnquiry } from "./EnquiryProvider";

export function Solutions({ art }: { art: Record<SolutionSlug, ReactNode> }) {
  const { open, isDesktop, openSolution, closeSolution } = useEnquiry();

  function toggle(slug: SolutionSlug, row: HTMLElement) {
    const isOpen = open === slug;
    // On desktop the detail pane always shows one solution.
    if (isOpen && isDesktop) return;
    const before = row.getBoundingClientRect().top;
    flushSync(() => (isOpen ? closeSolution() : openSolution(slug)));
    history.replaceState(null, "", `#${slug}`);
    // Closing a panel higher up must not move the row under the finger.
    const shift = row.getBoundingClientRect().top - before;
    if (shift) scrollBy({ top: shift, behavior: "instant" });
  }

  return (
    <section id="solutions" className="bg-white">
      <div className="solutions-screen py-16 lg:pt-0 lg:pb-24">
        <div className="solutions-head wrap">
          <h2 className="display title">
            What do you need for your workplace?
          </h2>
        </div>

        <ul className="solutions mt-8 lg:mt-0">
          {solutions.map((solution, i) => {
            const isOpen = open === solution.slug;
            return (
              <li key={solution.slug}>
                <h3
                  id={solution.slug}
                  className="solution-row"
                  data-open={isOpen || undefined}
                  style={{ "--i": i } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${solution.slug}-detail`}
                    aria-disabled={(isOpen && isDesktop) || undefined}
                    onClick={(e) =>
                      toggle(solution.slug, e.currentTarget.parentElement!)
                    }
                    className="group flex h-full min-h-22 w-full items-center gap-5 px-(--gutter) py-4 text-left lg:min-h-0 lg:py-2 lg:pr-7"
                  >
                    <span className="grow">
                      <span className="solution-name">{solution.name}</span>
                      <span className="mt-1 solution-summary">
                        {solution.summary}
                      </span>
                    </span>
                    <Expand open={isOpen} />
                  </button>
                </h3>
                <div
                  id={`${solution.slug}-detail`}
                  hidden={!isOpen}
                  className="solution-panel"
                >
                  <Detail solution={solution} art={art[solution.slug]} />
                </div>
              </li>
            );
          })}
          <li>
            <p className="solution-also">
              We also supply CCTV and physical security.{" "}
              <AskLink
                topic={topics.physicalSecurity}
                className="link inline-flex min-h-11 items-center whitespace-nowrap"
              >
                Ask about CCTV
              </AskLink>
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Expand({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="solution-toggle">
      <svg
        viewBox="0 0 20 20"
        width={18}
        height={18}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      >
        <path d="M4 10h12" />
        <path
          d="M10 4v12"
          className={`origin-center transition-transform duration-200 ${open ? "scale-y-0" : ""}`}
        />
      </svg>
    </span>
  );
}

function Detail({ solution, art }: { solution: Solution; art: ReactNode }) {
  const { pick } = useEnquiry();
  const picked = pick?.product.solution === solution.slug ? pick : null;
  const enquiries = picked
    ? [
        {
          label: `Ask about ${picked.product.topic}`,
          topic: picked.product.topic,
        },
        // Keep the other kinds of equipment within reach.
        ...solution.enquiries
          .filter(
            (e) =>
              !picked.product.label
                .toLowerCase()
                .includes(e.topic.toLowerCase())
          )
          .slice(0, 1),
      ]
    : solution.enquiries;

  return (
    <div className="solution-detail pb-9 lg:pb-0">
      <div className="solution-art" data-solution={solution.slug}>
        {art}
      </div>
      <div className="px-(--gutter) pt-7 lg:pt-6 lg:pl-10">
        <p className="max-w-[72ch] text-[1.0625rem] leading-relaxed font-medium text-ink">
          {solution.intro}
        </p>
        <dl className="mt-5 grid gap-x-10 gap-y-5 lg:mt-4 lg:gap-y-3 sm:grid-cols-2">
          {solution.items.map((item) => (
            <div key={item.name}>
              <dt className="font-bold text-ink">{item.name}</dt>
              <dd className="text-[0.9375rem] leading-normal">{item.text}</dd>
            </div>
          ))}
          {solution.brands.length > 0 && (
            <div>
              <dt className="font-bold text-ink">
                {solution.brands.length > 1 ? "Brands" : "Brand"}
              </dt>
              <dd className="text-[0.9375rem] leading-normal">
                {solution.brands.join(", ")}
              </dd>
            </div>
          )}
        </dl>
        <div className="mt-6 flex flex-wrap lg:mt-5 items-center gap-3">
          {enquiries.map((enquiry, i) => (
            <AskLink
              key={enquiry.topic}
              topic={enquiry.topic}
              className={`btn max-sm:w-full ${i ? "btn-line" : "btn-primary"}`}
            >
              {enquiry.label}
            </AskLink>
          ))}
        </div>
      </div>
    </div>
  );
}
