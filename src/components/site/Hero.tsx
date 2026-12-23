import tall from "@/assets/renders/hero-tall.webp";
import wide from "@/assets/renders/hero-wide.webp";
import { fibres } from "@/data/scene-paths";
import { company } from "@/data/site";
import { AskLink } from "./EnquiryProvider";
import { PhoneIcon } from "./icons";

/** Light travelling along the fibres, traced from the same 3D scene. */
function Pulses({ view }: { view: keyof typeof fibres }) {
  const { width, height, paths } = fibres[view];
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMaxYMax slice"
      className={`hero-pulses hero-${view}`}
      aria-hidden="true"
      focusable="false"
    >
      {paths.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          style={{
            animationDelay: `${(-i * 1.37).toFixed(2)}s`,
            animationDuration: `${3.6 + (i % 4) * 0.7}s`,
            animationDirection: i % 3 === 1 ? "reverse" : "normal",
          }}
        />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section className="hero on-dark" data-scene="hero">
      <div className="hero-picture" data-hero-picture>
        <picture>
          <source
            media="(min-width: 64rem)"
            srcSet={wide.src}
            width={wide.width}
            height={wide.height}
          />
          {}
          <img
            src={tall.src}
            width={tall.width}
            height={tall.height}
            alt=""
            fetchPriority="high"
          />
        </picture>
        <Pulses view="wide" />
        <Pulses view="tall" />
      </div>
      <div className="hero-copy wrap" data-hero-copy>
        <h1 className="display">
          Your office, <br />
          fully connected.
        </h1>
        <p>
          Computers, servers, networks and security for businesses and
          institutions. Supplied and installed by one team in Dehradun.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <AskLink className="btn btn-bright">Request a quote</AskLink>
          <a href={company.phone.href} className="btn btn-ghost">
            <PhoneIcon />
            Call us
            <span className="sr-only"> on {company.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
