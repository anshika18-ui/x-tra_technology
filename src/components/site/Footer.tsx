import { company, enquiryEndpoint, fullAddress } from "@/data/site";
import { navigation } from "./navigation";

const link =
  "inline-flex min-h-11 items-center font-semibold text-white underline decoration-transparent underline-offset-5 transition-colors hover:decoration-current";

export function Footer() {
  return (
    <footer className="on-blue bg-ink text-[#b4c4d9]">
      <div className="wrap grid gap-x-12 gap-y-8 py-12 text-base md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.1fr_1.5fr] lg:py-16">
        <div>
          <p className="text-lg font-bold text-white">{company.name}</p>
          <p className="mt-2 max-w-[34ch]">{fullAddress}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="-mt-2 grid grid-cols-2 lg:grid-cols-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="-mt-2">
          {[company.phone, company.altPhone].map((phone) => (
            <li key={phone.href}>
              <a href={phone.href} className={link}>
                {phone.display}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${company.email}`} className={link}>
              {company.email}
            </a>
          </li>
        </ul>
        <div id="privacy">
          <h2 className="text-base font-bold text-white">Privacy</h2>
          <p className="mt-2 max-w-[46ch]">
            This website sets no cookies and has no visitor tracking. We use the
            details in your enquiry only to reply to it.{" "}
            {enquiryEndpoint
              ? "They reach us by email."
              : "Nothing you type in the form reaches us until you send the email yourself."}
          </p>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/20 py-6 text-[0.9375rem]">
          © {new Date().getFullYear()} {company.name}. Brand names belong to
          their respective owners.
        </p>
      </div>
    </footer>
  );
}
