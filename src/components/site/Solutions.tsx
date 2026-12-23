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
      <div className="py-16 lg:pt-28 lg:pb-0">
        <h2 className="display wrap title">
          What do you need for your workplace?
        </h2>

        <ul className="solutions mt-9 lg:mt-16">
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
                    className="group flex h-full min-h-22 w-full items-center gap-5 px-(--gutter) py-4 text-left lg:pr-10"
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
              We also supply CCTV and other physical security equipment.{" "}
              <AskLink
                topic={topics.physicalSecurity}
                className="link inline-flex min-h-11 items-center"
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
    <div className="pb-9 lg:pb-20">
      <div className="solution-art" data-solution={solution.slug}>
        {art}
      </div>
      <div className="px-(--gutter) pt-7 lg:pt-10 lg:pl-14">
        <p className="max-w-[62ch] text-lg leading-relaxed font-medium text-ink lg:text-[1.375rem] lg:leading-normal">
          {solution.intro}
        </p>
        <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {solution.items.map((item) => (
            <div key={item.name}>
              <dt className="font-bold text-ink">{item.name}</dt>
              <dd className="text-base">{item.text}</dd>
            </div>
          ))}
          {solution.brands.length > 0 && (
            <div>
              <dt className="font-bold text-ink">
                {solution.brands.length > 1 ? "Brands" : "Brand"}
              </dt>
              <dd className="text-base">{solution.brands.join(", ")}</dd>
            </div>
          )}
        </dl>
        <div className="mt-7 flex flex-wrap items-center gap-3">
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
