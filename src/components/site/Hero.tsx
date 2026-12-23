import type { ReactNode } from "react";
import { company } from "@/data/site";
import { OfficeExplorer } from "./OfficeExplorer";
import { PhoneIcon } from "./icons";

export function Hero({ scene }: { scene: ReactNode }) {
  return (
    <section className="on-blue relative isolate overflow-clip bg-ink text-[#c5d3e6]">
      {/* The sweep from the logo, at the scale of the screen. */}
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-[48%] w-full lg:h-full"
        aria-hidden="true"
      >
        <path
          className="hero-sweep"
          d="M-20 808C560 790 820 420 1460 110V440C1060 470 660 800-20 812Z"
        />
      </svg>
      <div className="wrap grid items-center gap-x-4 gap-y-12 pt-11 pb-14 lg:min-h-[min(calc(100svh-var(--header)),1100px)] lg:grid-cols-[minmax(0,41fr)_minmax(0,59fr)] lg:py-10">
        <div>
          <p className="font-semibold text-white">
            {company.name} · {company.city}
          </p>
          <h1 className="display mt-4 text-[clamp(2.75rem,12vw,5rem)] text-white lg:mt-6 lg:text-[clamp(2.75rem,4.75vw,7.5rem)]">
            From one laptop <br className="max-sm:hidden" />
            to a fully <br className="max-sm:hidden" />
            <span className="text-sky sm:whitespace-nowrap">
              connected office.
            </span>
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg leading-relaxed lg:mt-7 2xl:text-xl 2xl:leading-relaxed">
            We supply and install computers, servers, secure networks, printers
            and video conferencing systems for businesses and institutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <a href="#solutions" className="btn btn-bright max-sm:w-full">
              Explore solutions
            </a>
            <a
              href={company.phone.href}
              className="btn btn-ghost max-sm:w-full"
            >
              <PhoneIcon />
              Call {company.phone.display}
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[820px] lg:max-w-[min(100%,1240px)]">
          <OfficeExplorer>{scene}</OfficeExplorer>
        </div>
      </div>
    </section>
  );
}
