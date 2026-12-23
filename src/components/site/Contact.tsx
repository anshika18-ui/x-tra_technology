import { company, directionsUrl } from "@/data/site";
import { EnquiryForm } from "./EnquiryForm";

const label = "text-[0.9375rem] text-[#d5e5fb]";
const underline =
  "underline decoration-white/40 decoration-[1.5px] underline-offset-5 transition-colors hover:decoration-white";

export function Contact() {
  const { address } = company;
  return (
    <section id="contact" className="on-blue bg-deep text-white">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16 lg:py-24">
        <div>
          <h2 className="display max-w-[12ch] text-[2.375rem] text-white lg:text-[2.75rem] xl:text-[3.75rem]">
            Tell us what you’re setting up.
          </h2>
          <address className="mt-9 grid gap-7 not-italic lg:mt-12">
            <div>
              <p className={label}>Call {company.contactPerson}, sales</p>
              <a
                href={company.phone.href}
                className="inline-flex min-h-11 items-center text-[1.75rem] leading-tight font-bold tracking-[-0.02em] sm:text-[2.125rem]"
              >
                <span className={underline}>{company.phone.display}</span>
              </a>
              <p>
                or{" "}
                <a
                  href={company.altPhone.href}
                  className={`inline-flex min-h-11 items-center font-semibold ${underline}`}
                >
                  {company.altPhone.display}
                </a>
              </p>
            </div>
            <div>
              <p className={label}>Email</p>
              {[company.email, company.altEmail].map((email) => (
                <p key={email}>
                  <a
                    href={`mailto:${email}`}
                    className={`inline-flex min-h-11 items-center text-lg font-semibold ${underline}`}
                  >
                    {email}
                  </a>
                </p>
              ))}
            </div>
            <div>
              <p className={label}>Visit the office</p>
              <p className="mt-1.5 max-w-[32ch]">
                {company.name}
                <br />
                {address.street}, {address.city}, {address.region}{" "}
                {address.postcode}, {address.country}
              </p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener"
                className={`inline-flex min-h-11 items-center font-bold ${underline}`}
              >
                Get directions on Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </address>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
