import Image from "next/image";
import cabling from "@/assets/renders/cabling.webp";
import { processSteps } from "@/data/site";

export function About() {
  return (
    <section id="about" className="about">
      <div className="about-top">
        <div className="about-copy">
          <h2 className="display title">
            One team, from first conversation to working office
          </h2>
          <p className="lead">
            X-Tra Technology, often written Xtra Technology, is an IT supplier
            and systems integrator on Rajpur Road, Dehradun (DDN), working with
            businesses and institutions.
          </p>
        </div>
        <div className="about-picture">
          <Image src={cabling} alt="" data-drift />
        </div>
      </div>
      <div className="wrap">
        <ol className="process" data-scene="process">
          {processSteps.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
