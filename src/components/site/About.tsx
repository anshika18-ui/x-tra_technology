import type { CSSProperties } from "react";
import { processSteps } from "@/data/site";

/* The logo's line: a thin start at lower left, rising and widening to the
   right. Drawn on a 1240-wide field and run off both edges of the screen. */
const W = 1240;
const rise = (x: number) =>
  30 + 270 * Math.pow(Math.max(0, W + 60 - x) / W, 1.9);
const weight = (x: number) => 3 + 40 * Math.max(0, (x + 420) / (W + 840));
const xs = Array.from({ length: 53 }, (_, i) => -420 + i * 40);
const edge = (sign: number) => (x: number) =>
  `${x} ${(rise(x) + (sign * weight(x)) / 2).toFixed(1)}`;
const sweep = `M${xs.map(edge(-1)).join("L")}L${[...xs].reverse().map(edge(1)).join("L")}Z`;

export function About() {
  return (
    <section id="about" className="on-blue overflow-clip bg-ink text-[#c5d3e6]">
      <div className="wrap pt-16 pb-16 lg:pt-28 lg:pb-32">
        <div className="relative z-10 max-w-[620px] 2xl:max-w-[820px]">
          <h2 className="display title text-white">
            One team, from first conversation to working office
          </h2>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">
            X-Tra Technology is an IT supplier and systems integrator based on
            Rajpur Road in Dehradun. We help businesses and institutions choose
            their equipment, then supply it, install it and show people how to
            use it.
          </p>
        </div>

        <div className="process">
          <svg
            viewBox={`0 0 ${W} 330`}
            className="process-sweep"
            aria-hidden="true"
            focusable="false"
          >
            <path d={sweep} className="sweep" />
          </svg>
          <ol className="process-steps">
            {processSteps.map((step, i) => (
              <li
                key={step.name}
                style={
                  {
                    "--y": (rise((i * (W + 40)) / 4 + 9) / W).toFixed(4),
                  } as CSSProperties
                }
              >
                <h3 className="text-xl leading-snug font-bold text-white lg:text-[1.375rem] tracking-[-0.02em]">
                  {step.name}
                </h3>
                <p className="mt-1.5 text-base">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
