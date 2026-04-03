export const siteConfig = {
  name: "Obito Topup",
  description:
    "Premium mobile-first marketplace for instant game top-ups in Uzbekistan.",
  supportHandle: "@obitohelp",
  supportEmail: "support@obito.uz",
  supportPhone: "+998 90 000 00 00",
  currency: "UZS"
} as const;

export const publicNavigation = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Games" },
  { href: "/promos", label: "Promos" },
  { href: "/support", label: "Support" },
  { href: "/faq", label: "FAQ" }
] as const;

export const mobileNavigation = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Games" },
  { href: "/promos", label: "Promos" },
  { href: "/profile", label: "Profile" }
] as const;

export const profileNavigation = [
  { href: "/profile", label: "Overview" },
  { href: "/profile/orders", label: "Orders" },
  { href: "/profile/wallet", label: "Wallet" },
  { href: "/profile/settings", label: "Settings" }
] as const;

export const adminNavigation = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/games", label: "Games" },
  { href: "/admin/suppliers", label: "Suppliers" },
  { href: "/admin/payments", label: "Payments" },
  { href: "/admin/promos", label: "Promos" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/tickets", label: "Tickets" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/settings", label: "Settings" }
] as const;
