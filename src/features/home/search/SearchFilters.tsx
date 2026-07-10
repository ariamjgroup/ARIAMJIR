"use client";

export default function SearchFilters() {
  return (
    <div
      className="
        grid

        grid-cols-5

        gap-5
      "
    >
      <select
        className="
          h-[60px]

          rounded-xl

          border
          border-white/10

          bg-white/5

          backdrop-blur-xl

          px-5

          text-white

          outline-none
        "
      >
        <option>دسته‌بندی</option>
      </select>

      <select
        className="
          h-[60px]

          rounded-xl

          border
          border-white/10

          bg-white/5

          backdrop-blur-xl

          px-5

          text-white

          outline-none
        "
      >
        <option>استان</option>
      </select>

      <select
        className="
          h-[60px]

          rounded-xl

          border
          border-white/10

          bg-white/5

          backdrop-blur-xl

          px-5

          text-white

          outline-none
        "
      >
        <option>برند</option>
      </select>

      <select
        className="
          h-[60px]

          rounded-xl

          border
          border-white/10

          bg-white/5

          backdrop-blur-xl

          px-5

          text-white

          outline-none
        "
      >
        <option>وضعیت</option>
      </select>

      <button
        className="
          h-[60px]

          rounded-xl

          bg-[#F58220]

          text-white

          text-[18px]

          font-bold

          transition-all

          hover:bg-[#dd6f18]

          hover:scale-[1.02]
        "
      >
        جستجو
      </button>
    </div>
  );
}