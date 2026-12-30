"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import StudioImage from "./StudioImage";

export default function BuySection() {
  const [availabilityVisible, setAvailabilityVisible] = useState(false);

  return (
    <section
      id="buy"
      aria-labelledby="buy-title"
      className="relative bg-black"
    >
      <div className="mx-auto flex min-h-[100svh] w-full max-w-[1280px] flex-col justify-center px-6 py-24 md:px-12 md:py-36 lg:py-40">
        {/* Primary editorial two-column product showcase */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Product Messaging & Primary CTA */}
          <Reveal className="flex flex-col items-start text-left lg:col-span-5">
            <p className="buy-eyebrow">AirPods Pro 3</p>

            <h2 id="buy-title" className="display-title buy-headline">
              The world’s best in-ear Active Noise Cancellation.
            </h2>

            <div className="mt-10 md:mt-12">
              <button
                type="button"
                onClick={() => setAvailabilityVisible((prev) => !prev)}
                aria-expanded={availabilityVisible}
                aria-controls="buy-availability-note"
                className="cta-button buy-cta"
              >
                Buy AirPods Pro 3
              </button>

              <p
                id="buy-availability-note"
                role="status"
                aria-live="polite"
                className={`mt-4 max-w-[26rem] text-[0.8125rem] leading-[1.55] text-[var(--text-subtitle)] transition-opacity duration-300 ${
                  availabilityVisible ? "opacity-100" : "pointer-events-none h-0 overflow-hidden opacity-0"
                }`}
              >
                AirPods Pro 3 direct ordering will be available here at launch.
              </p>
            </div>
          </Reveal>

          {/* Right Column: Dominant Studio Product Presentation */}
          <Reveal delayMs={140} className="reveal-media w-full lg:col-span-7">
            <figure className="buy-product-figure">
              <div className="buy-product-stage">
                <div className="buy-product-float">
                  <div className="buy-product-roll">
                    <StudioImage
                      src="/images/buy/airpods-pro-3-showcase.jpg"
                      alt="AirPods Pro 3 with open MagSafe charging case and both sculpted wireless earbuds presented against pure black."
                      sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 58vw, 740px"
                      className="scale-[1.06] object-contain"
                      surface="black"
                    />
                  </div>
                </div>
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
