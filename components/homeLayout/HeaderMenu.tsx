"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import { IoSearchSharp } from "react-icons/io5";
import { RiUser3Line } from "react-icons/ri";
import { GiSelfLove } from "react-icons/gi";
import { BsCart3 } from "react-icons/bs";

import { Images } from "@/components/constant/Images";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toggleMobileMenu } from "@/redux/slices/uiSlice";
import { menus } from "@/components/constant/menus";

export default function HeaderMenu() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="relative flex items-center px-4 md:px-20 py-4">
        {/* MOBILE MENU ICON */}
        <button
          className="md:hidden"
          onClick={() => dispatch(toggleMobileMenu())}
        >
          {mobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 ml-6">
          {menus.map((menu) => (
            <div key={menu.label} className="relative group">
              <Link
                href={menu.id}
                className={`font-medium font-Euclid px-3 py-2 ${
                  pathname === menu.id ? "text-yellow-500" : "text-black"
                } hover:text-yellow-500`}
              >
                {menu.label}
              </Link>

              {menu.submenu && (
                <div className="absolute grid grid-cols-3 top-full left-0 mt-6 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300 z-50">
                  {menu.submenu.map((subItem) => (
                    <Link
                      key={subItem.id}
                      href={subItem.id}
                      className="px-5 py-2 block hover:text-yellow-500"
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* LOGO */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Image src={Images.logo} alt="logo" className="w-28 md:w-36" />
        </div>

        {/* ICONS */}
        <div className="ml-auto flex items-center gap-4">
          <IoSearchSharp className="text-xl" />
          <BsCart3 className="text-xl" />

          {/* DESKTOP ONLY */}
          <RiUser3Line className="hidden md:block text-xl" />
          <GiSelfLove className="hidden md:block text-xl" />
        </div>
      </div>
    </div>
  );
}
