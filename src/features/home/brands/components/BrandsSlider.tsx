"use client";

import BrandCard from "./BrandCard";
import useBrands from "../hooks/useBrands";

export default function BrandsSlider() {
  const { brands } = useBrands();

  const items = [...brands, ...brands];

  return (
    <div className="relative overflow-hidden w-full">
      <div className="brands-track">
        {items.map((brand, index) => (
          <div
            key={`${brand.id}-${index}`}
            className="flex-shrink-0"
          >
            <BrandCard brand={brand} />
          </div>
        ))}
      </div>

      <style jsx>{`
        .brands-track {
          display: flex;
          gap: 28px;
          width: max-content;
          animation: scrollBrands 45s linear infinite;
        }

        .brands-track:hover {
          animation-play-state: paused;
        }

        @keyframes scrollBrands {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}