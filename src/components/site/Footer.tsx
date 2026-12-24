import Image from "next/image";
import logo from "@/assets/xtra-logo.png";
import { company, enquiryEndpoint } from "@/data/site";
import { navigation } from "./navigation";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <a href="#top">
            <Image
              src={logo}
              alt={`${company.name}, back to top`}
              className="h-auto w-[184px]"
            />
          </a>
          <nav aria-label="Footer">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li>
                <a href={company.phone.href}>{company.phone.display}</a>
              </li>
            </ul>
          </nav>
        </div>
        <p id="privacy">
          © {new Date().getFullYear()} {company.name}. Brand names belong to
          their owners. No cookies, no tracking.{" "}
          {enquiryEndpoint
            ? "We use your enquiry only to reply to it."
            : "Nothing you type reaches us until you send the email yourself."}
        </p>
      </div>
    </footer>
  );
}
