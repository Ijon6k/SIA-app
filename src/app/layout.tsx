
import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Navigation } from "@/components/navigation";
import { Toaster } from "sonner";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FinStock - Solusi Keuangan UMKM",
  description: "Kelola stok dan transaksi bisnis Anda dengan mudah",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full bg-white flex flex-col font-sans overflow-x-hidden">
        <StoreProvider>
          <main className="flex-1 max-w-md mx-auto w-full bg-slate-50/30 relative min-h-screen">
            <div className="pb-24 pt-6">
              {children}
            </div>
            <Navigation />
          </main>
          <Toaster position="top-center" richColors />
        </StoreProvider>
      </body>
    </html>
  );
}
