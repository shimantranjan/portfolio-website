import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import StarField from "@/components/ui/StarField";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { SmoothScroller } from "@/components/ui/SmoothScroller";
import { CustomCursor } from "@/components/ui/CustomCursor";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Shimant Ranjan | AI & Backend Engineer",
  description: "Portfolio of Shimant Ranjan - Building intelligent applications and scalable systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark scroll-smooth cursor-none ${instrumentSerif.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className={`font-sans bg-background text-foreground antialiased min-h-screen flex flex-col selection:bg-accent selection:text-black`}>
        <StarField />
        <SmoothScroller>
          <CustomCursor />
          <Navbar />
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}
