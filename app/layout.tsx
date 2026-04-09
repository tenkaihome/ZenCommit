import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ZenCommit - Peaceful Emojis",
  description: "A calming space to find the perfect commit emoji.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} font-quicksand antialiased bg-[#fafafa] text-[#4a5568] dark:bg-[#1a202c] dark:text-[#a0aec0] min-h-screen flex flex-col transition-colors duration-500`}>
        <Header />
        <main className="flex-grow pt-28 pb-16 w-full max-w-[1000px] mx-auto px-6 sm:px-10 lg:px-12">
          {children}
        </main>
      </body>
    </html>
  );
}
