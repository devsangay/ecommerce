import type { Metadata } from "next";
import { Josefin_Sans } from 'next/font/google';
import "./globals.css";
import Header from "@/components/common/header";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";

// 1. Setup the Font
const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-josefin',
  display: 'swap', // Ensures text remains visible during font load
});

// 2. Update Metadata to match your brand
export const metadata: Metadata = {
  title: "A Link to Bhutan | Unforgettable Travel Experiences",
  description: "Discover the magic of Bhutan through our curated travel packages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={josefinSans.variable}>
      <body className="antialiased font-josefin"> 
        {/* We removed StoreProvider because Prisma handles the data directly */}
        <div className="flex flex-col min-h-screen">
          <Header />
          <Navbar />
          
          {/* Main content area */}
          <main className="flex-grow">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}