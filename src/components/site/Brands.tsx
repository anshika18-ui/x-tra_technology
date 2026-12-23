import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import brother from "@/assets/brands/brother.svg";
import dell from "@/assets/brands/dell.svg";
import epson from "@/assets/brands/epson.svg";
import fortinet from "@/assets/brands/fortinet.svg";
import sophos from "@/assets/brands/sophos.png";
import trendMicro from "@/assets/brands/trend-micro.svg";
import { brands, otherBrands } from "@/data/site";
import { SolutionLink } from "./EnquiryProvider";
import { ArrowIcon } from "./icons";

/** `wordmark` logos already spell the name; the others get it set beside them. */
const logos: Record<
  string,
  { src: StaticImageData; size: string; wordmark?: boolean }
> = {
  "Dell Technologies": { src: dell, size: "h-18 w-18 lg:h-22 lg:w-22" },
  Fortinet: { src: fortinet, size: "h-13 w-auto lg:h-15" },
  Sophos: { src: sophos, size: "h-15 w-auto lg:h-18" },
  "Trend Micro": { src: trendMicro, size: "h-16 w-16 lg:h-20 lg:w-20" },
  Epson: { src: epson, size: "h-auto w-40 lg:w-48", wordmark: true },
  Brother: { src: brother, size: "h-auto w-40 lg:w-48", wordmark: true },
};

export function Brands() {
  return (
    <section id="brands" className="brand-wall">
      <div className="brand-intro on-blue">
        <h2 className="display title text-white">Brands we work with</h2>
        <div className="mt-6 xl:mt-auto">
          <p className="max-w-[36ch] text-lg">
            Already know what you want? Pick a product and we will take you to
            it, then carry the brand into your enquiry.
          </p>
          <p className="mt-5 font-bold">We also work with {otherBrands}.</p>
        </div>
      </div>
      <ul className="contents">
        {brands.map((brand) => {
          const logo = logos[brand.name];
          return (
            <li
              key={brand.name}
              className="brand-tile"
              style={{ "--brand": brand.color } as CSSProperties}
            >
              <h3 className="flex min-h-22 items-center gap-4">
                <Image
                  src={logo.src}
                  alt={logo.wordmark ? brand.name : ""}
                  className={`shrink-0 ${logo.size}`}
                />
                {!logo.wordmark && (
                  <span className="text-[1.625rem] leading-[1.05] font-bold tracking-[-0.03em] 2xl:text-[2rem]">
                    {brand.name}
                  </span>
                )}
              </h3>
              <ul className="mt-4 lg:mt-auto lg:pt-6">
                {brand.products.map((product) => (
                  <li key={product.topic}>
                    <SolutionLink
                      slug={product.solution}
                      pick={{ brand: brand.name, product }}
                      className="brand-product"
                    >
                      <span>
                        <span className="sr-only">{brand.name} </span>
                        {product.label}
                      </span>
                      <ArrowIcon />
                    </SolutionLink>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
