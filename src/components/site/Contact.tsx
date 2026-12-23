import { company, directionsUrl } from "@/data/site";
import { EnquiryForm } from "./EnquiryForm";

export function Contact() {
  const { address } = company;
  return (
    <section id="contact" className="contact">
      <div className="contact-details on-dark">
        <h2 className="display title">Tell us what you need.</h2>
        <address>
          <a href={company.phone.href} className="contact-phone">
            {company.phone.display}
          </a>
          <p>{company.contactPerson}, sales</p>
          <p className="mt-6 grid justify-items-start">
            {[company.email, company.altEmail].map((email) => (
              <a key={email} href={`mailto:${email}`} className="contact-link">
                {email}
              </a>
            ))}
          </p>
          <p className="mt-6 max-w-[34ch]">
            {address.street}, {address.city}, {address.region}{" "}
            {address.postcode}
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener"
            className="contact-link"
          >
            Get directions
            <span className="sr-only">
              {" "}
              on Google Maps (opens in a new tab)
            </span>
          </a>
        </address>
      </div>
      <div className="contact-form">
        <EnquiryForm />
      </div>
    </section>
  );
}
