import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Starfield from "@/components/Starfield";
import AdminButton from "@/components/AdminButton";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });
const outfit = Outfit({ subsets: ["latin"], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: "Atish Kumar | Portfolio",
  description: "Portfolio of Atish Kumar - Aspiring Entrepreneur & Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="antialiased text-white selection:bg-cyan-500 selection:text-black">
        <Starfield />
        <AdminButton />
        {children}
      </body>
    </html>
  );
}
