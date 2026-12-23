"use client";

import { useState, type ReactNode } from "react";
import { sceneAreas } from "@/data/site";
import { SolutionLink, useGoToSolution } from "./EnquiryProvider";

type AreaId = (typeof sceneAreas)[number]["id"];

/** Where each label sits around the drawing, from tablet size up. */
const place: Record<AreaId, string> = {
  meeting: "sm:left-[1%] sm:top-[4%]",
  network: "sm:right-[0%] sm:top-[11%]",
  computers: "sm:left-[2%] sm:bottom-[11%]",
  printing: "sm:right-[9%] sm:bottom-[9%]",
};

const areaOf = (target: EventTarget) =>
  sceneAreas.find(
    (a) =>
      a.id === (target as Element).closest<SVGElement>(".hit")?.dataset.area
  );

/** The office drawing, with a real link for each area of equipment. */
export function OfficeExplorer({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<AreaId>();
  const goTo = useGoToSolution();

  return (
    <div className="scene relative" data-active={active}>
      {/* Pointer shortcut only: the links below do the same for everyone. */}
      <div
        onPointerOver={(e) =>
          e.pointerType === "mouse" && setActive(areaOf(e.target)?.id)
        }
        onPointerLeave={() => setActive(undefined)}
        onClick={(e) => {
          const area = areaOf(e.target);
          if (area) goTo(area.solution);
        }}
      >
        {children}
      </div>

      <nav aria-label="Explore the office" className="mt-6 sm:mt-0">
        <p className="mb-3 font-semibold text-white sm:absolute sm:bottom-0 sm:left-0 sm:mb-0">
          Select an area to explore
        </p>
        <ul className="grid grid-cols-2 gap-2.5 sm:contents">
          {sceneAreas.map((area) => (
            <li key={area.id} className={`sm:absolute ${place[area.id]}`}>
              <SolutionLink
                slug={area.solution}
                className="scene-label"
                data-on={active === area.id || undefined}
                onPointerEnter={() => setActive(area.id)}
                onPointerLeave={() => setActive(undefined)}
                onFocus={() => setActive(area.id)}
                onBlur={() => setActive(undefined)}
              >
                {area.label}
              </SolutionLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
