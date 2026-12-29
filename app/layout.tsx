import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Multiwersum Wiki — polska encyklopedia postaci",
  description: "Bohaterowie, antybohaterowie, złoczyńcy i różne wersje postaci Marvela, DC i innych światów.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
