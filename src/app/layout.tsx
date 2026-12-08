import type { Metadata } from "next";
import { Golos_Text, Prata } from "next/font/google";
import "./globals.css";

const bodyFont = Golos_Text({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

const displayFont = Prata({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Kristel · Домашний текстиль и купальники в Новосибирске",
  description: "Европейский домашний текстиль, купальники и подарки с личным подбором. Новосибирск, Кирова, 25, 2 этаж.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
