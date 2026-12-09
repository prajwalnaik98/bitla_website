import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { firm } from "../src/content/site";
import { Header } from "../src/components/header";
import { Footer } from "../src/components/footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${firm.name} | ${firm.designation}`, template: `%s | ${firm.name}` },
  description: `${firm.name}, ${firm.designation} in Hyderabad.`,
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
