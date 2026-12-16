import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppOrb from "@/components/layout/WhatsAppOrb";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Preloader from "@/components/preloader/Preloader";
import Ribbons from "@/components/ui/Ribbons";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-jakarta", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Tizy Tech | AI Automation, 3D Web, Software & Lead Generation",
  description:
    "Tizy Tech builds 2D/3D websites, custom software, AI automation, e-commerce setups, US LLCs, and targeted lead generation for Pakistan, the UAE, and global markets.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        <Ribbons />
        <Preloader />
        <SmoothScroll />
        <Navbar />
        <main className="relative pt-24">{children}</main>
        <Footer />
        <WhatsAppOrb />
      </body>
    </html>
  );
}
