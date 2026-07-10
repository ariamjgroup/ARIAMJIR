"use client";

import type { Brand } from "../types/brand";

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({
  brand,
}: BrandCardProps) {
  return (
    <div
      className="
        group

        flex
        items-center
        justify-center

        w-[220px]
        h-[120px]

        rounded-[28px]

        border
        border-white/10

        bg-black/35

        backdrop-blur-2xl

        transition-all
        duration-500

        hover:border-[#F58220]/60

        hover:bg-black/55

        hover:shadow-[0_0_45px_rgba(245,130,32,.25)]

        hover:-translate-y-1
      "
    >
      <div
        className="
          flex
          flex-col
          items-center
          justify-center

          gap-3
        "
      >
        <img
          src={brand.logo}
          alt={brand.name}
          className="
            h-[42px]
            w-auto

            object-contain

            transition-all
            duration-500

            group-hover:scale-110
          "
        />

        <span
          className="
            text-white

            text-[15px]

            font-semibold

            tracking-wide
          "
        >
          {brand.name}
        </span>
      </div>
    </div>
  );
}