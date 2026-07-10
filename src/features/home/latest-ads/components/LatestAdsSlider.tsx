"use client";

import useAds from "../hooks/useAds";
import LatestAdCard from "./LatestAdCard";

export default function LatestAdsSlider() {
  const { featuredAds } = useAds();

  return (
    <div
      className="
        grid

        gap-8

        md:grid-cols-2

        xl:grid-cols-3
      "
    >
      {featuredAds.map((ad) => (
        <LatestAdCard
          key={ad.id}
          ad={ad}
        />
      ))}
    </div>
  );
}