import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "HOPE - AFF Health Ambassador Programme",
  description: "Empowering Girls. Building Healthier Communities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-white text-slate-900 antialiased min-h-screen">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
