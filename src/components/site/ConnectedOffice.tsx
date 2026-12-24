import type { CSSProperties } from "react";
import Image from "next/image";
import office from "@/assets/renders/office.webp";
import { officeScene } from "@/data/scene-paths";
import { officeSteps, topics, type Device } from "@/data/site";
import { AskLink, SolutionLink } from "./EnquiryProvider";

const { width, height, cables, anchors } = officeScene;
/** Where to look at each step, as a fraction of the picture's width. */
const focus = [0.22, 0.42, 0.42, 0.68, 0.68];

/** The pool of light around each device: centre and radii. */
const pools: Record<Device, [number, number, number, number]> = {
  firewall: [640, 890, 230, 150],
  switch: [1120, 860, 270, 170],
  server: [1070, 560, 240, 240],
  laptop: [1770, 890, 230, 200],
  monitor: [1620, 600, 260, 260],
  printer: [2050, 660, 230, 260],
  meeting: [1575, 220, 420, 330],
};

/**
 * One connection at a time, driven by scroll (see ScrollScenes). With reduced
 * motion or no JavaScript it is a still picture with every step listed.
 */
export function ConnectedOffice() {
  return (
    <section
      className="office on-blue"
      aria-labelledby="office-title"
      data-scene="office"
      data-step="0"
    >
      <div className="office-stage">
        <div
          className="office-frame"
          style={
            Object.fromEntries(
              focus.map((f, i) => [`--f${i}`, f])
            ) as CSSProperties
          }
        >
          <Image src={office} alt="" />
          {/* The same picture, fully lit, shown only around connected devices. */}
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="office-light"
            aria-hidden="true"
            focusable="false"
          >
            <defs>
              <radialGradient id="pool">
                <stop offset="0.45" stopColor="#fff" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <mask id="lit">
                {officeSteps.flatMap((step, i) =>
                  step.devices.map(({ id }) => {
                    const [cx, cy, rx, ry] = pools[id];
                    return (
                      <ellipse
                        key={id}
                        data-light={i}
                        {...{ cx, cy, rx, ry }}
                        fill="url(#pool)"
                      />
                    );
                  })
                )}
              </mask>
            </defs>
            <image
              href={office.src}
              width={width}
              height={height}
              mask="url(#lit)"
            />
          </svg>
          <svg
            viewBox={`0 0 ${width} ${height}`}
            aria-hidden="true"
            focusable="false"
          >
            {officeSteps.flatMap((step, i) =>
              step.devices.map(({ id }) => (
                <g key={id} data-cable={i}>
                  <path className="cable-glow" d={cables[id]} pathLength={1} />
                  <path className="cable-core" d={cables[id]} pathLength={1} />
                  <path className="cable-data" d={cables[id]} pathLength={1} />
                </g>
              ))
            )}
          </svg>
          {officeSteps.flatMap((step, i) =>
            step.devices.map(
              ({ id, label, solution }) =>
                label &&
                solution && (
                  <SolutionLink
                    key={id}
                    slug={solution}
                    className="office-label"
                    data-label={i}
                    style={{
                      left: `${(anchors[id][0] / width) * 100}%`,
                      top: `${(anchors[id][1] / height) * 100}%`,
                    }}
                  >
                    {label}
                  </SolutionLink>
                )
            )
          )}
        </div>
        <div className="office-copy wrap">
          <h2 id="office-title">How it all connects</h2>
          <ol className="office-steps">
            {officeSteps.map((step, i) => (
              <li key={step.title} data-copy={i}>
                <h3 className="display">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="office-foot">
            <div className="office-rail">
              {officeSteps.map((step, i) => (
                <button key={step.title} type="button" data-go={i}>
                  <span className="sr-only">{step.title}</span>
                  <i />
                </button>
              ))}
            </div>
            <AskLink topic={topics.office} className="btn btn-ghost">
              Plan a complete setup
            </AskLink>
          </div>
        </div>
      </div>
    </section>
  );
}
