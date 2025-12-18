export interface Country {
  country: string;
  code: string;
  symbol: string;
  flag: string;
}

export const countries: Country[] = [
  {
    country: "United States",
    code: "USD",
    symbol: "$",
    flag: "🇺🇸",
  },
  {
    country: "United Kingdom",
    code: "GBP",
    symbol: "£",
    flag: "🇬🇧",
  },
  {
    country: "Nigeria",
    code: "NGN",
    symbol: "₦",
    flag: "🇳🇬",
  },
  {
    country: "Canada",
    code: "CAD",
    symbol: "$",
    flag: "🇨🇦",
  },
];
