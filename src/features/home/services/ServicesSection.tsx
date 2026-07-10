"use client";

import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "./ServiceCard";

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-[1600px] px-8 py-28">

      <SectionTitle
        subtitle="SERVICES"
        title="خدمات ARIA MJ"
      />

      <div className="grid grid-cols-4 gap-8">

        <ServiceCard
          icon="🛒"
          title="خرید و فروش"
          description="ثبت آگهی تخصصی ماشین‌آلات صنعتی"
        />

        <ServiceCard
          icon="🔧"
          title="تعمیرات"
          description="شبکه تخصصی تعمیرکاران ماشین‌آلات"
        />

        <ServiceCard
          icon="⚙️"
          title="قطعات یدکی"
          description="تامین قطعات اصلی و وارداتی"
        />

        <ServiceCard
          icon="📦"
          title="اجاره تجهیزات"
          description="اجاره ماشین‌آلات در سراسر کشور"
        />

      </div>

    </section>
  );
}