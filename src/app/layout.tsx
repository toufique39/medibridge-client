import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import ThemeToggle from "@/components/layout/theme-toggle";
import AiButton from "@/components/layout/ai-button";
import Navbar from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MediBridge",
  description: "Book verified medical specialists online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
    
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
<body>
  <Navbar/>
  {children}
  <Footer />
  <ThemeToggle />
  <AiButton />

  <Toaster
    position="top-right"
    richColors
    closeButton
  />
</body>
    </html>
  );
}
