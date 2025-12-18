"use client";

import Image from "next/image";
import Link from "next/link";
import { IoIosArrowDown } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { closeMobileMenu, toggleMobileSubmenu } from "@/redux/slices/uiSlice";
import {
  toggleCurrencyDropdown,
  closeCurrencyDropdown,
  toggleLanguageDropdown,
  closeLanguageDropdown,
} from "@/redux/slices/uiSlice";
import { setCurrency } from "@/redux/slices/currencySlice";
import { setLanguage } from "@/redux/slices/languageSlice";
import { menus } from "@/components/constant/menus";
import { countries } from "@/components/constant/countries";
import { languages } from "@/components/constant/language";
import { Images } from "@/components/constant/Images";

export default function MobileMenu() {
  const dispatch = useAppDispatch();

  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const activeMobileSubmenu = useAppSelector(
    (state) => state.ui.activeMobileSubmenu
  );

  const currency = useAppSelector((state) => state.currency);
  const language = useAppSelector((state) => state.language);

  const currencyOpen = useAppSelector((state) => state.ui.currencyDropdownOpen);
  const languageOpen = useAppSelector((state) => state.ui.languageDropdownOpen);

  return (
    <div
      className={`md:hidden fixed top-16 left-0 w-full h-[calc(100vh-64px)]
      bg-white z-40 transform transition-transform duration-700 ease-in-out
      ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex flex-col h-full px-6 py-6 overflow-y-auto">
        {/*  NAV LINKS  */}
        <nav className="flex flex-col gap-5">
          {menus.map((menu) => (
            <div key={menu.label}>
              <button
                onClick={() =>
                  menu.submenu
                    ? dispatch(toggleMobileSubmenu(menu.label))
                    : dispatch(closeMobileMenu())
                }
                className="text-lg font-medium flex justify-between w-full"
              >
                {menu.label}
                {menu.submenu && <IoIosArrowDown />}
              </button>

              {/* SUBMENU */}
              {menu.submenu && activeMobileSubmenu === menu.label && (
                <div className="ml-4 mt-3 flex flex-col gap-3">
                  {menu.submenu.map((sub) => (
                    <Link
                      key={sub.id}
                      href={sub.id}
                      onClick={() => dispatch(closeMobileMenu())}
                      className="text-sm text-gray-600"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/*  AUTH BUTTONS */}
        <div className="mt-10 flex flex-col gap-4 items-center">
          <Link
            href="/login"
            onClick={() => dispatch(closeMobileMenu())}
            className="w-full text-center py-3 bg-black text-white rounded"
          >
            Login
          </Link>

          <Link
            href="/register"
            onClick={() => dispatch(closeMobileMenu())}
            className="w-full text-center py-3 border border-black text-black rounded"
          >
            Register
          </Link>
        </div>

        {/*  BOTTOM CONTROLS (HEADER TOP CONTENT) */}
        <div className="mt-auto pt-6 border-t flex justify-between items-center">
          {/* CURRENCY (LEFT) */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => dispatch(toggleCurrencyDropdown())}
          >
            <Image src={Images.flag} alt="flag" className="w-4" />
            <span className="text-sm">
              {currency.country} ({currency.code} {currency.symbol})
            </span>
            <IoIosArrowDown />
          </div>

          {/* LANGUAGE (RIGHT) */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => dispatch(toggleLanguageDropdown())}
          >
            <span className="text-sm">{language.name}</span>
            <IoIosArrowDown />
          </div>
        </div>

        {/*  CURRENCY DROPDOWN  */}
        {currencyOpen && (
          <div className="mt-4 border rounded">
            {countries.map((item) => (
              <div
                key={item.country}
                className="px-4 py-2 flex justify-between hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  dispatch(setCurrency(item));
                  dispatch(closeCurrencyDropdown());
                }}
              >
                <span>{item.country}</span>
                <span>
                  {item.code} {item.symbol}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* LANGUAGE DROPDOWN */}
        {languageOpen && (
          <div className="mt-4 border rounded">
            {languages.map((lang) => (
              <div
                key={lang.code}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  dispatch(setLanguage(lang));
                  dispatch(closeLanguageDropdown());
                }}
              >
                {lang.name}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
