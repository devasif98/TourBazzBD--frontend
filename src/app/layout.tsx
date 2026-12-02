import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_Bengali,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "TourBazz BD — সায়েদাবাদ থেকে ডে লং ও রিলাক্স ট্যুর",
  description:
    "সায়েদাবাদ, ঢাকা থেকে সাশ্রয়ী বাজেটে ৳৯৯৯ ডে লং ট্যুর, ৩ রাত ২ দিনের রিলাক্স ট্যুর এবং বান্দরবান ফুল অ্যাডভেঞ্চার। বিশ্বস্ত এডমিন ও মডারেটরের মাধ্যমে ম্যানুয়াল বুকিং।",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="bn"
      className={`${plusJakarta.variable} ${notoBengali.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#111827] selection:bg-[#115E3B] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
