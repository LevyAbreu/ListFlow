"use client";

import { Home, BarChart2, HelpCircle, User, Settings, LogOut, LayoutGrid, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

const NAVIGATION_ITEMS = [
  { href: "/screens/dashboard", icon: Home, label: "Home" },
  { href: "/screens/relatorios", icon: BarChart2, label: "Relatórios" },
  { href: "/screens/ajuda", icon: HelpCircle, label: "Ajuda" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout, user, isGhost } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error("Erro ao deslogar:", error);
    }
  };

  const isActive = (path: string) => pathname === path;

  return (
    <>
      {/* VERSÃO DESKTOP AJUSTADA 
          h-screen: Garante que ocupe 100% da altura da visão.
          sticky top-0: Trava a sidebar no topo enquanto o lado rola.
      */}
      <aside className="hidden md:flex w-64 h-screen sticky top-0 bg-secondary border-r border-border flex-col justify-between p-4 shadow-sm z-10">
        <div className="space-y-8">
          {/* Logo e Branding */}
          <Link href="/" className="flex items-center gap-3 px-2 text-accent hover:opacity-80 transition-all">
            <div className="bg-accent/10 p-2 rounded-lg ring-1 ring-accent/20">
              <LayoutGrid size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-text-main">ListFlow</span>
          </Link>

          {/* Navegação Principal */}
          <nav className="space-y-1">
            {NAVIGATION_ITEMS.map((item) => (
              <NavLink 
                key={item.href}
                {...item}
                active={isActive(item.href)}
              />
            ))}
          </nav>
        </div>

        {/* Componente de Perfil e Logout */}
        <UserProfile 
          user={user} 
          isGhost={isGhost} 
          onLogout={handleLogout} 
        />
      </aside>

      {/* VERSÃO MOBILE (Mantida conforme original) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-secondary border-t border-border flex items-center justify-around px-2 z-50 shadow-lg">
        {NAVIGATION_ITEMS.concat([{ href: "/screens/perfil", icon: User, label: "Perfil" }]).map((item) => (
          <Link 
            key={item.href}
            href={item.href} 
            className={`p-3 rounded-xl transition-all ${isActive(item.href) ? "text-accent" : "text-text-muted"}`}
          >
            <item.icon size={24} />
          </Link>
        ))}
      </nav>
    </>
  );
}

// Sub-componentes (Mantidos conforme original)
function NavLink({ href, icon: Icon, label, active }: { href: string, icon: any, label: string, active: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 p-3 rounded-xl font-semibold transition-all group ${
        active ? "bg-accent/10 text-accent" : "text-text-muted hover:bg-primary hover:text-accent"
      }`}
    >
      <Icon size={20} className={`${active ? "text-accent" : "group-hover:scale-110 transition-transform"}`} />
      {label}
    </Link>
  );
}

function UserProfile({ user, isGhost, onLogout }: { user: any, isGhost: boolean, onLogout: () => void }) {
  const initials = isGhost ? "GH" : user?.displayName?.substring(0, 2).toUpperCase() || "LA";

  return (
    <div className="relative group p-2 border-t border-border pt-4">
      <div className="flex items-center gap-3 p-2 rounded-xl transition-all hover:bg-primary cursor-pointer border border-transparent hover:border-border">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-md relative ${isGhost ? 'bg-text-muted' : 'bg-accent shadow-accent/20'}`}>
          {initials}
          {isGhost && (
            <div className="absolute -top-1 -right-1 bg-warning rounded-full p-0.5 border-2 border-secondary text-primary">
              <ShieldAlert size={10} />
            </div>
          )}
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-bold text-text-main truncate">
            {isGhost ? "Visitante (Ghost)" : user?.displayName || "Levy Abreu"}
          </span>
          <span className={`text-[10px] font-bold uppercase tracking-wider ${isGhost ? 'text-warning' : 'text-text-muted'}`}>
            {isGhost ? "Modo Offline" : "Acesso Premium"}
          </span>
        </div>
      </div>

      <div className="absolute bottom-full mb-2 left-0 w-full bg-secondary border border-border rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-2 transform translate-y-2 group-hover:translate-y-0">
        <ActionLink href="/screens/perfil" icon={User} label="Meu Perfil" />
        <ActionLink href="/screens/ajustes" icon={Settings} label="Configurações" />
        <div className="h-[1px] bg-border my-2 mx-1" />
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-2 p-2 text-sm font-bold text-danger hover:bg-danger/5 rounded-lg transition-colors"
        >
          <LogOut size={16} /> Encerrar Sessão
        </button>
      </div>
    </div>
  );
}

function ActionLink({ href, icon: Icon, label }: { href: string, icon: any, label: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 p-2 text-sm font-medium text-text-muted hover:bg-primary hover:text-accent rounded-lg transition-colors">
      <Icon size={16} /> {label}
    </Link>
  );
}