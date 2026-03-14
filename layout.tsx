import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "Timebook - AI Journal",
  description: "Your AI-powered journaling companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="min-h-screen bg-background">
          <Navbar />
          <div className="flex">
            <Sidebar />
            <main className="flex-1 ml-0 lg:ml-64 pt-16 px-4 md:px-8 py-8 max-w-5xl mx-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
