import { brands, otherBrands } from "@/data/site";
import { SolutionLink } from "./EnquiryProvider";
import { ArrowIcon } from "./icons";

export function Brands() {
  return (
    <section id="brands" className="border-t border-rule bg-white">
      <div className="wrap py-16 lg:py-24">
        <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[5fr_7fr]">
          <h2 className="display text-[2.125rem] lg:text-[3.25rem]">
            Brands we work with
          </h2>
          <p className="max-w-[52ch] lg:pb-1.5">
            Already know what you want? Pick a product and we will take you to
            it, then carry the brand into your enquiry.
          </p>
        </div>

        <ul className="mt-9 grid sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {brands.map((brand) => (
            <li
              key={brand.name}
              className="border-t border-rule py-6 sm:pr-8 lg:py-8"
            >
              <h3 className="text-[1.625rem] leading-tight font-bold tracking-[-0.03em] lg:text-[2rem]">
                {brand.name}
              </h3>
              <ul className="mt-2">
                {brand.products.map((product) => (
                  <li key={product.topic}>
                    <SolutionLink
                      slug={product.solution}
                      pick={{ brand: brand.name, product }}
                      className="group inline-flex min-h-11 items-center gap-2 font-semibold text-deep"
                    >
                      <span className="sr-only">{brand.name} </span>
                      <span className="underline decoration-[#9fc3f3] decoration-[1.5px] underline-offset-5 transition-colors group-hover:decoration-current">
                        {product.label}
                      </span>
                      <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                    </SolutionLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="border-t border-rule pt-6">
          We also work with {otherBrands}.
        </p>
      </div>
    </section>
  );
}
