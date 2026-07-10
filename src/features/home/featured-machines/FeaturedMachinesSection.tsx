"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import FeaturedMachineCard from "./FeaturedMachineCard";

export default function FeaturedMachinesSection() {
  return (
    <section
      className="
        mx-auto
        max-w-[1600px]
        px-8
        py-24
      "
    >
      <SectionTitle
        subtitle="FEATURED"
        title="ماشین‌آلات ویژه"
      />

      <div
        className="
          grid
          grid-cols-4
          gap-8
        "
      >
        <FeaturedMachineCard
          title="بیل مکانیکی CAT 320"
          brand="Caterpillar"
          price="۸,۴۵۰,۰۰۰,۰۰۰ تومان"
        />

        <FeaturedMachineCard
          title="لودر WA470"
          brand="Komatsu"
          price="۶,۹۸۰,۰۰۰,۰۰۰ تومان"
        />

        <FeaturedMachineCard
          title="جرثقیل ۵۰ تن"
          brand="XCMG"
          price="۱۲,۵۰۰,۰۰۰,۰۰۰ تومان"
        />

        <FeaturedMachineCard
          title="بولدوزر D8R"
          brand="CAT"
          price="۱۴,۹۰۰,۰۰۰,۰۰۰ تومان"
        />
      </div>
    </section>
  );
}