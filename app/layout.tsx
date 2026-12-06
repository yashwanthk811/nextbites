import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Cantarell } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const cantarell = Cantarell({
  variable: "--font-cantarell",
  weight: "700",
  subsets: ["latin"],
})


export function Navbar() {
  return (
    <div className="flex justify-between">
      <nav className="flex gap-[12px] box-content">
        <Link href="../">Home</Link>
        <Link href="../About">About</Link>
      </nav>
      <Link className={`${cantarell.className} text-[30px]`} href={"https://github.com/yashwanthk811/nextbites"} target="_blank">NextBites</Link>
    </div>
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
        <br />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
