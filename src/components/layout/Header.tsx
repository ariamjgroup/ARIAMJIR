"use client";

import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";
import MegaMenu from "./MegaMenu";

import {
  HeaderSearch,
} from "@/features/home/search";

export default function Header() {
  return (
    <>
      <div className="hidden xl:block">
        <DesktopHeader />
      </div>

      <div className="xl:hidden">
        <MobileHeader />
      </div>

      <MegaMenu />

      <HeaderSearch />
    </>
  );
}