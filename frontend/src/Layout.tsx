import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Wallet, TrendingUp, LayoutDashboard, Search, Bell, Menu, User, Settings, LogOut } from 'lucide-react';
const SidebarItem = ({ icon: Icon, title, to }: { icon: any, title: string, to: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${isActive ? 'bg-muted text-primary' : 'text-muted-foreground'}`}>
      <Icon className="h-4 w-4" />
      {title}
    </Link>
  );
};

export const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row bg-background">
      {/* Sidebar Desktop */}
      <div className="hidden border-r bg-card md:block md:w-64 lg:w-72 shadow-sm">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-16 items-center border-b px-4 lg:px-6">
            <Link to="/" className="flex items-center gap-2 font-bold text-primary text-xl">
              <LayoutDashboard className="h-6 w-6" />
              <span>FinanceBudget</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
              <SidebarItem icon={Home} title="Dashboard" to="/" />
              <SidebarItem icon={Wallet} title="Actifs & Passifs" to="/assets-liabilities" />
              <SidebarItem icon={TrendingUp} title="Suivi des actions" to="/stocks" />
            </nav>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 min-w-0">
        <header className="flex h-16 items-center gap-4 border-b bg-card px-4 lg:px-6 shadow-sm justify-between">
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-muted-foreground hover:text-foreground focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link to="/" className="flex items-center gap-2 font-bold text-primary text-lg">
              <LayoutDashboard className="h-5 w-5" />
              <span>FB</span>
            </Link>
          </div>

          <div className="hidden md:flex w-full flex-1 items-center max-w-md">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Rechercher..."
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pl-9"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-auto">
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-destructive text-[9px] text-white">3</span>
            </button>
            <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-semibold overflow-hidden">
               <User className="h-4 w-4"/>
            </div>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-card border-b z-50 p-4 shadow-lg flex flex-col gap-2">
            <SidebarItem icon={Home} title="Dashboard" to="/" />
            <SidebarItem icon={Wallet} title="Actifs & Passifs" to="/assets-liabilities" />
            <SidebarItem icon={TrendingUp} title="Suivi des actions" to="/stocks" />
            <div className="h-px bg-border my-2"></div>
            <SidebarItem icon={Settings} title="Paramètres" to="#" />
            <SidebarItem icon={LogOut} title="Déconnexion" to="#" />
          </div>
        )}

        <main className="flex-1 p-4 lg:p-8 overflow-y-auto bg-muted/20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
