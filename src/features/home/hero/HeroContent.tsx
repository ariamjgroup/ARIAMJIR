"use client";

export default function HeroContent() {
  return (
    <div
      className="
        absolute
        inset-0

        z-20

        flex
        items-end
        justify-end

        px-20

        pb-[230px]
      "
    >
      <div
        className="
          max-w-[760px]

          text-right
        "
      >
        <div
          className="
            inline-flex

            items-center

            rounded-full

            border

            border-[#F58220]/30

            bg-black/20

            backdrop-blur-md

            px-8

            py-3

            mb-10

            text-[#F58220]

            tracking-[5px]

            uppercase

            text-[18px]
          "
        >
          INDUSTRIAL MARKETPLACE
        </div>

        <h1
          className="
            text-white

            font-black

            leading-[1.15]

            text-[74px]
          "
        >
          مرجع تخصصی
          <br />

          خرید و فروش
          <br />

          <span className="text-[#F58220]">
            ماشین‌آلات صنعتی
          </span>
        </h1>

        <p
          className="
            mt-10

            text-[22px]

            leading-[2.2]

            text-white/90

            max-w-[650px]
          "
        >
          خرید، فروش، اجاره، تعمیرات، تامین قطعات یدکی،
          خدمات فنی مهندسی، ماشین‌آلات راهسازی،
          معدنی، عمرانی، صنایع نفت، گاز،
          پتروشیمی، نیروگاهی و تجهیزات صنعتی.
        </p>

        <div className="flex gap-5 justify-end mt-14">

          <button
            className="
              h-[62px]

              px-14

              rounded-2xl

              bg-[#F58220]

              text-white

              text-[18px]

              font-bold

              hover:scale-105

              transition
            "
          >
            شروع جستجو
          </button>

          <button
            className="
              h-[62px]

              px-14

              rounded-2xl

              border

              border-white/20

              bg-white/5

              backdrop-blur-md

              text-white

              text-[18px]

              font-bold

              hover:bg-white/10

              transition
            "
          >
            مشاهده آگهی‌ها
          </button>

        </div>
      </div>
    </div>
  );
}