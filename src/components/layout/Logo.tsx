"use client";

export default function Logo() {
  return (
    <a
      href="/"
      className="flex items-center gap-3 group select-none"
    >
      {/* Logo Icon */}
      <div
        className="
          h-12
          w-12
          rounded-xl
          bg-gradient-to-br
          from-orange-500
          to-orange-700
          shadow-lg
          flex
          items-center
          justify-center
          text-white
          text-xl
          font-black
          transition
          duration-300
          group-hover:scale-105
        "
      >
        A
      </div>

      {/* Logo Text */}
      <div className="leading-tight">

        <h1
          className="
            text-white
            text-2xl
            font-black
            tracking-wide
          "
        >
          ARIA MJ
        </h1>

        <p
          className="
            text-orange-400
            text-xs
            tracking-[3px]
            uppercase
          "
        >
          INDUSTRIAL MARKETPLACE
        </p>

      </div>

    </a>
  );
}