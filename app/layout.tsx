import "./globals.css";
import type { Metadata } from "next";
import Sidebar from "./src/components/sidebar";

export const metadata: Metadata = {
  title: "ListFlow - Gerenciador de Listas",
  description: "Controle seus gastos e inventários",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body 
        className="flex flex-col md:flex-row h-screen bg-primary text-text-main antialiased overflow-hidden"
        suppressHydrationWarning={true}
      >
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="min-h-full">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}