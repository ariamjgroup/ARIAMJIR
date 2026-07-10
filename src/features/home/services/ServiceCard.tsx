"use client";

import GlassPanel from "@/components/ui/GlassPanel";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <GlassPanel
      className="p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F58220]/40"
    >
      <div className="text-5xl mb-8">
        {icon}
      </div>

      <h3 className="text-white text-2xl font-bold">
        {title}
      </h3>

      <p className="mt-5 text-white/70 leading-8">
        {description}
      </p>
    </GlassPanel>
  );
}