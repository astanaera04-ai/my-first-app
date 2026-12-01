import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/unbounded";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bek Urazbek — Software Engineering student",
  description:
    "Portfolio of Bek Urazbek: Python Telegram bot, Java design patterns and algorithms, and web projects.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
