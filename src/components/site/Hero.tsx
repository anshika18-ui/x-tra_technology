import type { ReactNode } from "react";
import { company } from "@/data/site";
import { OfficeExplorer } from "./OfficeExplorer";
import { PhoneIcon } from "./icons";

export function Hero({ scene }: { scene: ReactNode }) {
  return (
    <section className="overflow-x-clip bg-white">
      <div className="wrap grid items-center gap-x-6 gap-y-10 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:py-14">
        <div>
          <p className="font-semibold text-ink">
            {company.name} · {company.city}
          </p>
          <h1 className="display mt-4 text-[clamp(2.625rem,11.5vw,4rem)] lg:mt-5 lg:text-[clamp(2.75rem,4.45vw,4.125rem)]">
            From one laptop <br className="max-sm:hidden" />
            to a fully <br className="max-sm:hidden" />
            <span className="text-blue sm:whitespace-nowrap">
              connected office.
            </span>
          </h1>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed lg:mt-6">
            We supply and install computers, servers, secure networks, printers
            and video conferencing systems for businesses and institutions.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-8">
            <a href="#solutions" className="btn btn-primary max-sm:w-full">
              Explore solutions
            </a>
            <a href={company.phone.href} className="btn btn-line max-sm:w-full">
              <PhoneIcon className="text-deep" />
              Call {company.phone.display}
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[760px] lg:mx-0 lg:w-[calc(100%+clamp(0px,3vw,64px))] lg:max-w-none">
          <OfficeExplorer>{scene}</OfficeExplorer>
        </div>
      </div>
    </section>
  );
}
