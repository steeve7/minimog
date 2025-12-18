'use client'
import React from 'react'
import { IoIosArrowDown } from "react-icons/io";
import Image from 'next/image'
import {Images} from '@/components/constant/Images' 
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import { countries } from '@/components/constant/countries';
import { setCurrency } from '@/redux/slices/currencySlice';
import { toggleCurrencyDropdown, closeCurrencyDropdown } from '@/redux/slices/uiSlice';
import { languages } from "@/components/constant/language";
import { setLanguage } from "@/redux/slices/languageSlice";
import {
  toggleLanguageDropdown,
  closeLanguageDropdown,
} from "@/redux/slices/uiSlice";
import { useTranslate } from "@/redux/hooks/useTranslate";



export default function Header() {
  const dispatch = useAppDispatch();
  const currency = useAppSelector((state) => state.currency);
  const isOpen = useAppSelector((state) => state.ui.currencyDropdownOpen);
  const language = useAppSelector((state) => state.language);
  const isLangOpen = useAppSelector((state) => state.ui.languageDropdownOpen);
  const t = useTranslate();


  return (
    <div className="hidden md:block w-full bg-white border-b border-gray-200">
      {/*First Header */}
      <div className="w-full relative flex md:flex-row flex-col items-center gap-2 lg:px-20 md:px-10 py-2">
        {/*First content */}
        <div
          className="flex flex-row items-center gap-1 cursor-pointer"
          onClick={() => dispatch(toggleCurrencyDropdown())}
        >
          <Image src={Images.flag} alt="united-flag-image" className="w-4" />
          <p>
            {currency.country} ({currency.code} {currency.symbol})
          </p>
          <IoIosArrowDown />
        </div>
        {/*second content */}
        {/* Dropdown */}
        {isOpen && (
          <div className="absolute top-full left-20 mt-2 w-64 bg-white border rounded shadow-md z-50">
            {countries.map((item) => (
              <div
                key={item.country}
                className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100"
                onClick={() => {
                  dispatch(setCurrency(item));
                  dispatch(closeCurrencyDropdown());
                }}
              >
                <span>{item.flag}</span>
                <span className="font-medium">{item.country}</span>
                <span className="ml-auto text-sm text-gray-500">
                  {item.code} {item.symbol}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="absolute left-1/2 -translate-x-1/2">
          <p>{t.topMessage}</p>
        </div>
        {/*third content */}
        <div
          className="flex ml-auto items-center gap-1 cursor-pointer"
          onClick={() => dispatch(toggleLanguageDropdown())}
        >
          <p>{language.name}</p>
          <IoIosArrowDown />
        </div>
        {isLangOpen && (
          <div className="absolute top-full right-20 mt-2 w-48 bg-white border rounded shadow-md z-50">
            {languages.map((lang) => (
              <div
                key={lang.code}
                className="px-4 py-2 cursor-pointer hover:bg-gray-100"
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
