"use client";

import type { WhyItem } from "../types/why";

interface Props {
  item: WhyItem;
}

export default function WhyCard({ item }: Props) {
  return (
    <article className="group rounded-[28px] border border-white/10 bg-black/40 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#F58220]/40">

      <div className="mb-6 text-5xl">
        {item.icon}
      </div>

      <h3 className="mb-4 text-2xl font-bold text-white">
        {item.title}
      </h3>

      <p className="leading-8 text-gray-300">
        {item.description}
      </p>

    </article>
  );
}