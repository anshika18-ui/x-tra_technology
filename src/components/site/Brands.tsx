"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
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
  "Dell Technologies": { src: dell, size: "h-11 w-11" },
  Fortinet: { src: fortinet, size: "h-7 w-auto" },
  Sophos: { src: sophos, size: "h-9 w-auto" },
  "Trend Micro": { src: trendMicro, size: "h-9 w-9" },
  Epson: { src: epson, size: "h-auto w-26", wordmark: true },
  Brother: { src: brother, size: "h-auto w-26", wordmark: true },
};

export function Brands() {
  const [active, setActive] = useState(0);
  return (
    <section id="brands" className="brands">
      <div className="wrap">
        <div className="brands-head">
          <h2 className="display title">Brands we work with</h2>
          <p>Also {otherBrands}.</p>
        </div>
        <ul className="brand-row" data-brands>
          {brands.map((brand, i) => {
            const logo = logos[brand.name];
            return (
              <li key={brand.name} data-on={i === active || undefined}>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls="brand-products"
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && setActive(i)
                  }
                >
                  <Image
                    src={logo.src}
                    alt={logo.wordmark ? brand.name : ""}
                    className={`shrink-0 ${logo.size}`}
                  />
                  {!logo.wordmark && (
                    <span>
                      {brand.name === "Dell Technologies" ? (
                        <>
                          <span className="sr-only">Dell </span>Technologies
                        </>
                      ) : (
                        brand.name
                      )}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <div id="brand-products" className="brand-products">
          {brands.map((brand, i) => (
            <ul key={brand.name} hidden={i !== active}>
              {brand.products.map((product) => (
                <li key={product.topic}>
                  <SolutionLink
                    slug={product.solution}
                    pick={{ brand: brand.name, product }}
                    className="brand-product"
                  >
                    <span>
                      {brand.name} {product.label.toLowerCase()}
                    </span>
                    <ArrowIcon />
                  </SolutionLink>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
