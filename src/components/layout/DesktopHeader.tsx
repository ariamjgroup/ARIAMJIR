"use client";

import Logo from "./Logo";
import NavMenu from "./NavMenu";
import CTAButton from "./CTAButton";

export default function DesktopHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100]">
      <div className="mx-auto max-w-[1600px] px-8">

        <div
          className="
            mt-5
            h-[92px]
            rounded-2xl
            px-8

            flex
            items-center
            justify-between

            bg-black/45
            backdrop-blur-xl
            border
            border-white/10
            shadow-2xl
          "
        >
          <Logo />

          <NavMenu />

          <CTAButton />
        </div>

      </div>
    </header>
  );
}