import Link from "next/link";
import { company } from "@/data/site";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center gap-5 py-16">
      <h1 className="display text-[2.375rem] lg:text-[3.75rem]">
        This page isn’t here.
      </h1>
      <p>
        The link may be old. Start from the homepage or call{" "}
        <a className="link" href={company.phone.href}>
          {company.phone.display}
        </a>
        .
      </p>
      <p>
        <Link className="btn btn-primary" href="/">
          Go to the {company.name} homepage
        </Link>
      </p>
    </main>
  );
}
