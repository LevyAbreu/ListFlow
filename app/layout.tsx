import "./globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "./src/context/AuthContext";
import LayoutClientWrapper from "./src/components/LayoutClientWrapper";

export const metadata: Metadata = {
  title: "ListFlow - Gerenciador de Listas",
  description: "Controle seus gastos e inventários",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body suppressHydrationWarning>
        <AuthProvider>
          <LayoutClientWrapper>
            {children}
          </LayoutClientWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}