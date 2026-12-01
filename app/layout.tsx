import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export function Navbar() {
  return (
    <nav className="flex items-center gap-[12px]">
      <Link href="../">Home</Link>
      <Link href="../About">About</Link>
    </nav>
  );
}
export function Footer() {
  return (
    <footer>
      <hr />
      <p className="text-[12px]">Built with ❤️ using Next.js, Typescript and JSX.</p>
    </footer>
  )
}


export const metadata: Metadata = {
  title: "NextBites: Quick recipes you'll actually cook",
  description: "A tiny recipe app built with Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
