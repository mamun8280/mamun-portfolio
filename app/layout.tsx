import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mamun | Junior Full Stack Developer",
  description: "Portfolio of Mamun, a Junior Full Stack Developer and CSE student.",
  openGraph: {
    title: "Mamun | Junior Full Stack Developer",
    description: "Portfolio of Mamun, a Junior Full Stack Developer and CSE student.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#141852",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
