"use client";

export default function SearchInput() {
  return (
    <div className="relative">

      <input
        type="text"
        placeholder="جستجوی ماشین‌آلات، قطعات، برند، خدمات ..."
        className="
          h-[68px]
          w-full

          rounded-2xl

          border
          border-white/10

          bg-white/5

          backdrop-blur-xl

          px-7

          text-[20px]
          text-white

          outline-none

          placeholder:text-gray-400

          transition-all

          focus:border-[#F58220]
          focus:bg-white/[0.07]
        "
      />

      <div
        className="
          absolute

          left-6
          top-1/2

          -translate-y-1/2

          text-gray-400

          pointer-events-none
        "
      >
        🔍
      </div>

    </div>
  );
}