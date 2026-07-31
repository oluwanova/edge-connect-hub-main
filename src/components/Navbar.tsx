import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase, ChevronDown, GraduationCap, LayoutDashboard, LogOut,
  Menu, Settings, Sun, TrendingUp, Wifi, X
} from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

const services = [
  { name: 'Internet', brand: 'EdgeLinks', description: 'WiFi and vouchers', href: '/edgelinks', icon: Wifi, tone: 'text-amber-600 bg-amber-50' },
  { name: 'Learning', brand: 'EdgeLab', description: 'Practical skills and mentorship', href: '/edgelab', icon: GraduationCap, tone: 'text-blue-600 bg-blue-50' },
  { name: 'Energy', brand: 'EdgeWorks', description: 'Solar and power solutions', href: '/edgeworks', icon: Sun, tone: 'text-emerald-600 bg-emerald-50' },
  { name: 'Investments', brand: 'EdgeFunds', description: 'Fund community infrastructure', href: '/edgefunds', icon: TrendingUp, tone: 'text-violet-600 bg-violet-50' },
  { name: 'Work', brand: 'EdgeGigs', description: 'Find work or hire talent', href: '/edgegigs', icon: Briefcase, tone: 'text-orange-600 bg-orange-50' },
];

export function Navbar() {
  const { currentUser, userData, logout, isAdmin, primaryRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const active = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="brand-header fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Showball's Edge home">
          <img
            src="/favicon.ico"
            alt=""
            className="h-10 w-10 rounded-xl bg-white object-contain p-0.5"
          />
          <span className="text-base font-semibold tracking-tight text-white">
            Showball's Edge
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link className={`nav-simple-link ${active('/') ? 'nav-simple-link-active' : ''}`} to="/">Home</Link>
          <DropdownMenu>
            <DropdownMenuTrigger className={`nav-simple-link flex items-center gap-1 ${services.some(s => active(s.href)) ? 'nav-simple-link-active' : ''}`}>
              Services <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="nav-dropdown w-80 rounded-2xl border-slate-700 bg-slate-950 p-2 shadow-xl">
              {services.map(({ name, brand, description, href, icon: Icon, tone }) => (
                <DropdownMenuItem key={href} asChild>
                  <Link to={href} className="nav-dropdown-item flex cursor-pointer gap-3 rounded-xl p-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${tone}`}><Icon className="h-4 w-4" /></span>
                    <span>
                      <span className="block font-medium text-slate-900">{name} <span className="font-normal text-slate-400">· {brand}</span></span>
                      <span className="block text-xs text-slate-400">{description}</span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link className={`nav-simple-link ${active('/how-it-works') ? 'nav-simple-link-active' : ''}`} to="/how-it-works">How it works</Link>
          <Link className={`nav-simple-link ${active('/about') ? 'nav-simple-link-active' : ''}`} to="/about">About</Link>
          <Link className={`nav-simple-link ${active('/help') ? 'nav-simple-link-active' : ''}`} to="/help">Support</Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="nav-account-trigger gap-2 rounded-xl text-slate-200">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-500 text-xs font-semibold text-slate-950">
                    {userData?.full_name?.charAt(0) || 'U'}
                  </span>
                  {userData?.full_name?.split(' ')[0] || 'Account'}
                  <span className="text-[9px] uppercase text-slate-500">{primaryRole.replace('_', ' ')}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl border-slate-700 bg-slate-950 text-slate-200">
                <DropdownMenuItem onClick={() => navigate('/dashboard')}><LayoutDashboard className="mr-2 h-4 w-4" />Dashboard</DropdownMenuItem>
                {isAdmin && <DropdownMenuItem onClick={() => navigate('/dashboard/admin')}><LayoutDashboard className="mr-2 h-4 w-4" />Admin page</DropdownMenuItem>}
                <DropdownMenuItem onClick={() => navigate('/settings')}><Settings className="mr-2 h-4 w-4" />Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600"><LogOut className="mr-2 h-4 w-4" />Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">Sign in</Link>
              <Button onClick={() => navigate('/signup')} className="rounded-xl bg-amber-400 px-5 text-slate-950 hover:bg-amber-300">Get started</Button>
            </>
          )}
        </div>

        <button onClick={() => setMobileOpen(v => !v)} className="nav-menu-button rounded-lg p-2 text-slate-200 lg:hidden" aria-label="Toggle menu">
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1">
            <Link to="/" className="mobile-simple-link">Home</Link>
            <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Services</p>
            {services.map(({ name, href, icon: Icon }) => (
              <Link key={href} to={href} className="mobile-simple-link flex items-center gap-3"><Icon className="h-4 w-4" />{name}</Link>
            ))}
            <Link to="/how-it-works" className="mobile-simple-link">How it works</Link>
            <Link to="/about" className="mobile-simple-link">About</Link>
            <Link to="/help" className="mobile-simple-link">Support</Link>
            <div className="grid grid-cols-2 gap-2 pt-3">
              {currentUser ? (
                <>
                  <Button onClick={() => navigate('/dashboard')} variant="outline">Dashboard</Button>
                  {isAdmin && <Button onClick={() => navigate('/dashboard/admin')} variant="outline">Admin</Button>}
                  <Button onClick={handleLogout} variant="outline">Sign out</Button>
                </>
              ) : (
                <>
                  <Button onClick={() => navigate('/login')} variant="outline">Sign in</Button>
                  <Button onClick={() => navigate('/signup')} className="bg-slate-950 text-white">Get started</Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
