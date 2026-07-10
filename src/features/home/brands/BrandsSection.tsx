"use client";

import BrandsSlider from "./components/BrandsSlider";

export default function BrandsSection() {
  return (
    <section className="relative py-28 overflow-hidden">

      <div className="max-w-[1700px] mx-auto px-8">

        <div className="text-center mb-16">

          <div className="inline-flex items-center justify-center rounded-full border border-[#F58220]/30 bg-black/20 backdrop-blur-xl px-7 py-2">

            <span className="text-[#F58220] tracking-[5px] text-sm font-bold uppercase">
              Brands
            </span>

          </div>

          <h2 className="mt-7 text-white font-black text-[56px]">
            برندهای معتبر
          </h2>

          <p className="mt-7 max-w-[850px] mx-auto text-white/70 leading-9 text-[18px]">
            معتبرترین تولیدکنندگان ماشین‌آلات، تجهیزات معدنی،
            راهسازی، عمرانی، صنایع نفت، گاز، پتروشیمی و نیروگاهی
            در یک پلتفرم تخصصی.
          </p>

        </div>

        <BrandsSlider />

      </div>

    </section>
  );
}