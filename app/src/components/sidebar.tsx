"use client";

import { Home, BarChart2, HelpCircle, User, Settings, LogOut, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* VERSÃO DESKTOP (Lateral) */}
      <aside className="hidden md:flex w-64 bg-secondary border-r border-border flex-col justify-between p-4 shadow-sm z-10">
        <div>
          <Link href="/" className="flex items-center gap-3 px-2 mb-10 text-accent hover:opacity-80 transition-opacity">
            <div className="bg-accent/10 p-2 rounded-lg">
              <LayoutGrid size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-text-main">ListFlow</span>
          </Link>

          <nav className="space-y-1">
            <DesktopNavLink href="/" icon={<Home size={20} />} label="Home" active={isActive("/")} />
            <DesktopNavLink href="/relatorios" icon={<BarChart2 size={20} />} label="Relatórios" active={isActive("/relatorios")} />
            <DesktopNavLink href="/ajuda" icon={<HelpCircle size={20} />} label="Ajuda" active={isActive("/ajuda")} />
          </nav>
        </div>

        <UserProfile isActive={isActive} />
      </aside>

      {/* VERSÃO MOBILE (Barra Inferior Fixa) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-secondary border-t border-border flex items-center justify-around px-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <MobileNavLink href="/" icon={<Home size={24} />} active={isActive("/")} />
        <MobileNavLink href="/relatorios" icon={<BarChart2 size={24} />} active={isActive("/relatorios")} />
        <MobileNavLink href="/ajuda" icon={<HelpCircle size={24} />} active={isActive("/ajuda")} />
        <MobileNavLink href="/perfil" icon={<User size={24} />} active={isActive("/perfil")} />
      </nav>
    </>
  );
}

// Sub-componentes para limpeza de código
function DesktopNavLink({ href, icon, label, active }: { href: string, icon: React.ReactNode, label: string, active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 p-3 rounded-xl font-semibold transition-all ${
        active ? "bg-accent/10 text-accent" : "text-text-muted hover:bg-primary hover:text-accent"
      }`}
    >
      {icon} {label}
    </Link>
  );
}

function MobileNavLink({ href, icon, active }: { href: string, icon: React.ReactNode, active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`p-3 rounded-xl transition-all ${
        active ? "text-accent" : "text-text-muted"
      }`}
    >
      {icon}
    </Link>
  );
}

function UserProfile({ isActive }: { isActive: (path: string) => boolean }) {
  return (
    <div className="relative group p-2 border-t border-border pt-4">
      <div className="flex items-center gap-3 cursor-pointer hover:bg-primary p-2 rounded-xl transition-all">
        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold shadow-md shadow-accent/20">
          LA
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-bold leading-tight text-text-main truncate">Levy Abreu</span>
          <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">Premium</span>
        </div>
      </div>

      <div className="absolute bottom-0 left-full ml-2 w-48 bg-secondary border border-border rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 p-2 border-l-4 border-l-accent">
        <Link href="/perfil" className="w-full flex items-center gap-2 p-2.5 text-sm font-medium text-text-muted hover:bg-primary hover:text-accent rounded-lg transition-colors">
          <User size={16} /> Ver Perfil
        </Link>
        <Link href="/ajustes" className="w-full flex items-center gap-2 p-2.5 text-sm font-medium text-text-muted hover:bg-primary hover:text-accent rounded-lg transition-colors">
          <Settings size={16} /> Ajustes
        </Link>
        <div className="h-[1px] bg-border my-1.5 mx-2"></div>
        <button className="w-full flex items-center gap-2 p-2.5 text-sm font-bold text-danger hover:bg-danger/5 rounded-lg transition-colors">
          <LogOut size={16} /> Sair
        </button>
      </div>
    </div>
  );
}