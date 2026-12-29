import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { BRAND } from "@/data/coolbat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.product}`,
  description: BRAND.tagline,
  icons: {
    icon: [
      { url: "/gemini-svg.svg", type: "image/svg+xml" },
    ],
    shortcut: "/gemini-svg.svg",
    apple: "/gemini-svg.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-brand-white text-brand-blueDark">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
