'use client';

import { usePathname } from "next/navigation";
import Sidebar from "./sidebar";
import { useAuth } from "../context/AuthContext";

export default function LayoutClientWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, isGhost } = useAuth();

  const isAuthPage = pathname === "/login" || (!user && !isGhost && pathname === "/");

  return (
    <div className="flex min-h-screen bg-primary">
      {!isAuthPage && <Sidebar />}
      
      <main className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}