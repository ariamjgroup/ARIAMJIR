"use client";

import GlassPanel from "@/components/ui/GlassPanel";

interface CategoryCardProps {
  title: string;
  count: string;
}

export default function CategoryCard({
  title,
  count,
}: CategoryCardProps) {
  return (
    <GlassPanel
      className="
        h-[240px]

        p-8

        cursor-pointer

        transition-all
        duration-300

        hover:-translate-y-2
        hover:border-[#F58220]/40
      "
    >
      <div className="flex h-full flex-col justify-between">

        <div
          className="
            h-16
            w-16

            rounded-2xl

            bg-[#F58220]/15

            flex
            items-center
            justify-center

            text-3xl
          "
        >
          🚜
        </div>

        <div>

          <h3
            className="
              text-white

              text-2xl

              font-bold
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-3

              text-white/60

              text-lg
            "
          >
            {count}
          </p>

        </div>

      </div>
    </GlassPanel>
  );
}