"use client";

import LatestAdsSlider from "./components/LatestAdsSlider";

export default function LatestAdsSection() {
  return (
    <section className="relative py-28">

      <div className="max-w-[1700px] mx-auto px-8">

        <div className="text-center mb-16">

          <div
            className="
              inline-flex

              rounded-full

              border

              border-[#F58220]/30

              px-6

              py-2

              backdrop-blur-xl
            "
          >
            <span
              className="
                text-[#F58220]

                uppercase

                tracking-[5px]

                text-sm

                font-bold
              "
            >
              Latest Ads
            </span>
          </div>

          <h2
            className="
              mt-7

              text-[56px]

              font-black

              text-white
            "
          >
            جدیدترین آگهی‌ها
          </h2>

          <p
            className="
              mt-6

              text-white/70

              max-w-[820px]

              mx-auto

              leading-9
            "
          >
            جدیدترین ماشین‌آلات، تجهیزات، قطعات و خدمات
            ثبت شده در ARIA MJ.
          </p>

        </div>

        <LatestAdsSlider />

      </div>

    </section>
  );
}