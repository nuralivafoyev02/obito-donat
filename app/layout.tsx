import type { Metadata, Viewport } from "next";

import "@/app/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://obito.uz"),
  title: {
    default: "Obito Topup",
    template: "%s | Obito Topup"
  },
  description:
    "Premium mobile-first game top-up marketplace for Uzbekistan with instant checkout, secure payments, and tracked fulfillment.",
  keywords: [
    "game topup",
    "mobile legends top up",
    "pubg mobile uc",
    "free fire diamonds",
    "uzbekistan payments",
    "digital goods"
  ],
  openGraph: {
    title: "Obito Topup",
    description:
      "Fast, tracked, premium game top-ups for Mobile Legends, PUBG Mobile, Free Fire, Call of Duty Mobile, and more.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Obito Topup",
    description:
      "Fast, tracked, premium game top-ups for Mobile Legends, PUBG Mobile, Free Fire, Call of Duty Mobile, and more."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1020",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
