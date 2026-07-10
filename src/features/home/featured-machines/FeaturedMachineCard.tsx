"use client";

import GlassPanel from "@/components/ui/GlassPanel";
import Button from "@/components/ui/Button";

interface FeaturedMachineCardProps {
  title: string;
  brand: string;
  price: string;
  image?: string;
}

export default function FeaturedMachineCard({
  title,
  brand,
  price,
}: FeaturedMachineCardProps) {
  return (
    <GlassPanel
      className="
        overflow-hidden
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#F58220]/40
      "
    >
      <div className="aspect-[16/10] bg-[#181818]" />

      <div className="p-7">

        <div className="text-white text-2xl font-bold">
          {title}
        </div>

        <div className="mt-3 text-white/60">
          {brand}
        </div>

        <div className="mt-6 text-[#F58220] text-3xl font-black">
          {price}
        </div>

        <Button
          className="mt-8 w-full"
        >
          مشاهده جزئیات
        </Button>

      </div>
    </GlassPanel>
  );
}