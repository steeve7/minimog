"use client";

import HeaderTop from "./Header";
import HeaderMenu from "./HeaderMenu";
import MobileMenu from "./MobileMenu";

export default function HeaderWrapper() {
  return (
    <div className="w-full">
      <HeaderTop />
      <HeaderMenu />
      <MobileMenu />
    </div>
  );
}
