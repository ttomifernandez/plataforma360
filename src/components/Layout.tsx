import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Layers, 
  ClipboardList, 
  Settings,
  Bell,
  User
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface NavItemProps {
  to: string;
  icon: React.ElementType;
  label: string;
  mobileOnly?: boolean;
}

const NavItem = ({ to, icon: Icon, label }: NavItemProps) => (
  <NavLink
    to={to}
    className={({ isActive }) => cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
      isActive 
        ? "bg-primary/10 text-primary border-r-2 border-primary md:border-r-0" 
        : "text-slate-400 hover:bg-primary/5 hover:text-slate-200"
    )}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </NavLink>
);

const MobileNavItem = ({ to, icon: Icon, label }: NavItemProps) => (
  <NavLink
    to={to}
  >
    {({ isActive }) => (
      <div className={cn(
        "flex flex-col items-center gap-1 transition-colors",
        isActive ? "text-primary" : "text-slate-400"
      )}>
        <Icon size={24} fill={isActive ? "currentColor" : "none"} />
        <span className="text-[10px] font-medium">{label}</span>
      </div>
    )}
  </NavLink>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAuthFlow = location.pathname.startsWith('/add-field');

  if (isAuthFlow) return <>{children}</>;

  return (
    <div className="flex h-screen overflow-hidden bg-background-dark">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 border-r border-primary/10 flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <LayoutDashboard className="text-background-dark" size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-primary">Agro 360</h1>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/fields" icon={MapIcon} label="Mis Lotes" />
          <NavItem to="/satellite" icon={Layers} label="Satélite" />
          <NavItem to="/reports" icon={ClipboardList} label="Reportes" />
        </nav>

        <div className="p-4 mt-auto space-y-4">
          <NavItem to="/settings" icon={Settings} label="Configuración" />
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Almacenamiento</p>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[65%]"></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 text-right">6.5 GB de 10 GB</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header for Mobile/Desktop */}
        <header className="h-16 flex items-center justify-between px-6 bg-background-dark/80 backdrop-blur-md border-b border-primary/10 z-20">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-sm hidden md:inline">Agro 360 /</span>
            <span className="font-semibold text-slate-100">
              {location.pathname === '/' ? 'Dashboard' : 
               location.pathname === '/fields' ? 'Mis Lotes' :
               location.pathname === '/satellite' ? 'Imágenes Satelitales' :
               location.pathname === '/reports' ? 'Reportes de Recorrida' : 'Configuración'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-primary/10 rounded-full transition-colors">
              <Bell size={20} className="text-slate-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background-dark"></span>
            </button>
            <button className="p-1 hover:bg-primary/10 rounded-full transition-colors">
              <User size={24} className="text-slate-400" />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {children}
        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background-dark/90 backdrop-blur-xl border-t border-primary/10 flex justify-around items-center pt-3 pb-8 px-6 z-50">
          <MobileNavItem to="/" icon={LayoutDashboard} label="Inicio" />
          <MobileNavItem to="/fields" icon={MapIcon} label="Lotes" />
          <MobileNavItem to="/satellite" icon={Layers} label="Satelital" />
          <MobileNavItem to="/reports" icon={ClipboardList} label="Reportes" />
        </nav>
      </main>
    </div>
  );
}
