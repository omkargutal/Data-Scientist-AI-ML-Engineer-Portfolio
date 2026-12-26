import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const body = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-body" });
const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Omkar Gutal, Data Scientist and AI/ML Engineer",
  description: "Machine learning for forecasting, NLP and predictive analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
