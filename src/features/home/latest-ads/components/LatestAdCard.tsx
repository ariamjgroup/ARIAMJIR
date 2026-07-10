"use client";

import GlassPanel from "@/components/ui/GlassPanel";
import Button from "@/components/ui/Button";

import type { Ad } from "../types/ad";

interface LatestAdCardProps {
  ad: Ad;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

export default function LatestAdCard({
  ad,
}: LatestAdCardProps) {
  return (
    <GlassPanel
      className="
        overflow-hidden
        w-[360px]
        transition-all
        duration-500
        hover:-translate-y-2
      "
    >
      <div className="relative">

        <img
          src={ad.image}
          alt={ad.title}
          className="
            w-full
            h-[240px]
            object-cover
          "
        />

        {ad.featured && (
          <div
            className="
              absolute
              top-4
              right-4
              rounded-full
              bg-[#F58220]
              px-4
              py-2
              text-xs
              font-bold
              text-white
            "
          >
            ویژه
          </div>
        )}

        {ad.verified && (
          <div
            className="
              absolute
              top-4
              left-4
              rounded-full
              bg-emerald-500
              px-4
              py-2
              text-xs
              font-bold
              text-white
            "
          >
            تأیید شده
          </div>
        )}

      </div>

      <div className="p-6">

        <div
          className="
            text-[#F58220]
            text-sm
            font-bold
          "
        >
          {ad.brand}
        </div>

        <h3
          className="
            mt-2
            text-xl
            font-black
            text-white
          "
        >
          {ad.title}
        </h3>

        <div
          className="
            mt-4
            flex
            justify-between
            text-white/70
            text-sm
          "
        >
          <span>{ad.province}</span>

          <span>{ad.year}</span>
        </div>

        <div
          className="
            mt-3
            text-white/70
            text-sm
          "
        >
          {ad.workingHours
            ? ad.workingHours.toLocaleString() + " ساعت"
            : "بدون کارکرد"}
        </div>

        <div
          className="
            mt-6
            flex
            items-center
            justify-between
          "
        >

          <div>

            <div
              className="
                text-xs
                text-white/50
              "
            >
              قیمت
            </div>

            <div
              className="
                mt-1
                text-[#F58220]
                text-2xl
                font-black
              "
            >
              {formatPrice(ad.price)}
            </div>

          </div>

          <Button>
            مشاهده
          </Button>

        </div>

      </div>

    </GlassPanel>
  );
}