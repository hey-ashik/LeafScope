import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppContext";
import { BrandHeader } from "@/components/BrandHeader";
import { AppFooter } from "@/components/AppFooter";
import { SamplePickerModal } from "@/components/SamplePickerModal";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LeafScope — Image-Based Plant Disease Detection",
  description:
    "Local GoogLeNet (Inception v1) plant leaf disease classifier inspired by Mohanty et al. (2016), powered by Flask and Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-[var(--surface)] text-[var(--ink)]">
        <AppProvider>
          <BrandHeader />
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <AppFooter />
          <SamplePickerModal />
        </AppProvider>
      </body>
    </html>
  );
}
