"use client";

const menus = [
  "صفحه اصلی",
  "بازار ماشین‌آلات",
  "برندها",
  "خدمات فنی",
  "اخبار",
  "دانشنامه",
  "تماس با ما",
];

export default function NavMenu() {
  return (
    <nav className="flex items-center gap-10">

      {menus.map((item) => (
        <button
          key={item}
          className="
            relative
            text-white
            text-[15px]
            font-medium
            transition
            hover:text-orange-500
            after:absolute
            after:left-0
            after:-bottom-2
            after:h-[2px]
            after:w-0
            after:bg-orange-500
            after:transition-all
            hover:after:w-full
          "
        >
          {item}
        </button>
      ))}

    </nav>
  );
}