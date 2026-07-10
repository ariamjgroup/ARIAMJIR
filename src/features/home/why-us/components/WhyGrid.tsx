"use client";

import WhyCard from "./WhyCard";
import useWhyUs from "../hooks/useWhyUs";

export default function WhyGrid() {
  const { whyUs } = useWhyUs();

  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {whyUs.map((item) => (
        <WhyCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}