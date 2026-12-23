import type { ReactNode } from "react";
import { setupArt } from "@/components/scene/details";
import { topics } from "@/data/site";
import { AskLink } from "./EnquiryProvider";

const source = [
  {
    art: setupArt.firewall,
    name: "A firewall",
    text: "Checks what comes in from the internet and what goes out.",
  },
  {
    art: setupArt.cabling,
    name: "Network cabling",
    text: "Runs from one small cabinet to every desk and shared device.",
  },
];
const devices = [
  {
    art: setupArt.laptops,
    name: "Laptops",
    text: "One for each person, set up and protected.",
  },
  {
    art: setupArt.printer,
    name: "A shared printer",
    text: "Prints, scans and copies for the whole office.",
  },
  {
    art: setupArt.meeting,
    name: "A video meeting room",
    text: "A large screen, camera and microphone, ready for calls.",
  },
];

function Piece({
  art,
  name,
  text,
  className,
}: {
  art: ReactNode;
  name: string;
  text: string;
  className: string;
}) {
  return (
    <li className={`setup-piece ${className}`}>
      <div className="setup-art">{art}</div>
      <div>
        <h3 className="text-lg leading-snug tracking-[-0.02em] font-bold">
          {name}
        </h3>
        <p className="mt-0.5 max-w-[30ch] text-[0.9375rem] leading-normal">
          {text}
        </p>
      </div>
    </li>
  );
}

/** Shows how the pieces of a small office join up. An example, not a project. */
export function ExampleSetup() {
  return (
    <section
      className="bg-[#cfe3fd] text-[#33435a]"
      aria-labelledby="example-title"
    >
      <div className="wrap py-16 lg:py-20">
        <div className="setup">
          <div className="setup-copy">
            <h2 id="example-title" className="display title">
              What a new office might need
            </h2>
            <p className="mt-5 max-w-[50ch]">
              Take an office of 25 people. This is an example to help you plan,
              not a completed client project. Your list may be shorter, longer
              or quite different.
            </p>
            <AskLink topic={topics.office} className="btn btn-primary mt-7">
              Discuss a similar setup
            </AskLink>
          </div>
          <ul className="setup-source" aria-label="Connection">
            {source.map((piece) => (
              <Piece key={piece.name} {...piece} className="setup-inline" />
            ))}
          </ul>
          <ul className="setup-devices" aria-label="Equipment people use">
            {devices.map((piece) => (
              <Piece key={piece.name} {...piece} className="setup-branch" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
