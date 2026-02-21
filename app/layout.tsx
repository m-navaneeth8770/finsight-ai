import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinSight AI - Financial Intelligence Platform",
  description: "Enterprise-grade AI-powered financial document analysis and underwriting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
        {children}
      </body>
    </html>
  );
}
