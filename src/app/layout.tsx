import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chalan — bilingual invoices and delivery challans",
  description: "Generate professional, bilingual (Bangla/English) invoices and delivery challans for your online shop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">{children}</body>
    </html>
  );
}
