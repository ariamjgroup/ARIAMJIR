"use client";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="text-right mb-12">

      {subtitle && (
        <div
          className="
            text-[#F58220]
            tracking-[4px]
            uppercase
            text-sm
            mb-4
          "
        >
          {subtitle}
        </div>
      )}

      <h2
        className="
          text-white
          text-5xl
          font-black
        "
      >
        {title}
      </h2>

    </div>
  );
}