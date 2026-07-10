"use client";

import SearchInput from "./SearchInput";
import SearchFilters from "./SearchFilters";

export default function HeroSearch() {
  return (
    <section
      className="
        absolute
        left-1/2
        bottom-12
        -translate-x-1/2
        z-30
        w-[94%]
        max-w-[1550px]
      "
    >
      <div
        className="
          rounded-[30px]
          border
          border-white/10
          bg-black/45
          backdrop-blur-2xl
          shadow-[0_35px_90px_rgba(0,0,0,.5)]
          p-8
        "
      >
        <SearchInput />

        <div className="mt-7">
          <SearchFilters />
        </div>
      </div>
    </section>
  );
}