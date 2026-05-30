import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CompareBar from "@/components/ui/CompareBar";

export const metadata: Metadata = {
  title: "CollegeCompass India | Discover, Compare, and Save Colleges",
  description: "Explore the best colleges and universities in India. Compare fees, placements, NIRF rankings, NAAC grades, facilities, and student reviews.",
  keywords: "careers360, collegedunia, college compass, indian colleges, iit, nit, coep, bits pilani, engineering colleges, compare colleges, college finder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-[#f8f9ff] text-[#0b1c30] dark:bg-slate-950 dark:text-slate-100 font-body">
        <Providers>
          <Navbar />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <Footer />
          <CompareBar />
        </Providers>
      </body>
    </html>
  );
}
