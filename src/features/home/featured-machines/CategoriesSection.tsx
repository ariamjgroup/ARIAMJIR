"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import CategoryCard from "./CategoryCard";

export default function CategoriesSection() {
  return (
    <section
      className="
        mx-auto

        max-w-[1600px]

        px-8

        py-28
      "
    >
      <SectionTitle
        subtitle="CATEGORIES"
        title="دسته‌بندی ماشین‌آلات"
      />

      <div
        className="
          grid

          grid-cols-4

          gap-8
        "
      >
        <CategoryCard
          title="راهسازی"
          count="۱,۲۵۰ آگهی"
        />

        <CategoryCard
          title="معدنی"
          count="۸۹۰ آگهی"
        />

        <CategoryCard
          title="جرثقیل"
          count="۶۴۰ آگهی"
        />

        <CategoryCard
          title="لیفتراک"
          count="۵۳۰ آگهی"
        />
      </div>
    </section>
  );
}