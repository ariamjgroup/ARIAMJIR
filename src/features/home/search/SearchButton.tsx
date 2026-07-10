"use client";

import useSearch from "./useSearch";

export default function SearchButton() {
  const { setOpen } = useSearch();

  return (
    <button
      onClick={() => setOpen(true)}
      className="
        h-12
        w-12

        rounded-xl

        border
        border-white/10

        bg-white/5

        backdrop-blur-xl

        transition-all

        hover:bg-white/10

        text-white
      "
    >
      🔍
    </button>
  );
}