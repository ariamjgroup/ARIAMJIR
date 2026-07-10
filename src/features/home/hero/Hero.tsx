"use client";

import HeroSlider from "./HeroSlider";
import HeroContent from "./HeroContent";

import { HeroSearch } from "@/features/home/search";

export default function Hero() {
  return (
    <section
      className="
        relative
        h-screen
        min-h-[880px]
        overflow-hidden
      "
    >
      <HeroSlider />

      <div className="absolute inset-0 bg-black/50 z-10" />

      <HeroContent />

      <HeroSearch />
    </section>
  );
}