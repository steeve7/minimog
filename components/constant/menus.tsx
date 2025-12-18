export interface Menu {
  id: string;
  label: string;
  submenu?: Menu[];
}

export const menus: Menu[] = [
  { id: "/", label: "Home" },
  { id: "/shop", label: "Shop" },
  { id: "/products", label: "Products" },
  {
    id: "#",
    label: "Pages",
    submenu: [
      { id: "/about", label: "About Us" },
      { id: "/blog", label: "Blog" },
      { id: "/mission", label: "Mission" },
      { id: "/faq", label: "FAQs" },
      { id: "/contact", label: "Contact Us" },
      { id: "/accounts", label: "My Accounts" },
    ],
  },
];
