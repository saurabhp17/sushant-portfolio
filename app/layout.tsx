import type { Metadata } from "next";
import { Manrope, Playfair_Display, Berkshire_Swash } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const berkshire = Berkshire_Swash({ weight: "400", subsets: ["latin"], variable: "--font-berkshire" });

export const metadata: Metadata = {
  title: "Sushant Deshmukh | Architect",
  description: "Portfolio of Sushant Deshmukh, specializing in residential and commercial architecture. Creating spaces that inspire, function, and endure.",
  keywords: ["Architecture", "Interior Design", "Sushant Deshmukh", "Pune Architect", "Sustainable Design"],
  openGraph: {
    title: "Sushant Deshmukh | Architect",
    description: "Creating spaces that inspire, function, and endure.",
    url: "https://sushantsstudio.com",
    siteName: "Sushant Deshmukh Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          "min-h-screen bg-neutral-50 font-sans text-neutral-900 antialiased",
          manrope.variable,
          playfair.variable,
          berkshire.variable
        )}
      >
        <Navbar />
        <main className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
