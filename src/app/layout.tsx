import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MoneyMgr+ | Contador de Gastos",
  description: "Tu gestor de finanzas personal moderno y sincronizado.",
};

import { AuthProvider } from "@/context/AuthContext";
import FAB from "@/components/FAB";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} font-sans antialiased overflow-x-hidden pb-20 lg:pb-0 lg:pl-64`}>
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen p-4 lg:p-8">
            {children}
          </main>
          <FAB />
        </AuthProvider>
      </body>
    </html>
  );
}
