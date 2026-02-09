// src/components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthContext } from '@/hooks/use-auth';
import {
  Building2,
  Users,
  DollarSign,
  Menu,
  X,
  LogOut,
  User,
  Shield,
  Home,
  BarChart3,
  Settings,
  Bell,
  ChevronDown,
  HelpCircle,
  BookOpen,
  Info,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NavLink } from '@/components/NavLink';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const { isAuthenticated, profile, logout } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  // User dropdown items
  const getUserMenuItems = () => {
    if (!isAuthenticated) return [];

    const items = [
      { name: 'My Dashboard', path: '/dashboard', icon: BarChart3 },
    ];

    if (profile?.hostel_id) {
      items.push({ name: 'My Hostel', path: `/hostel/${profile.hostel_id}`, icon: Building2 });
    }

    if (profile?.role === 'landlord' || profile?.role === 'agent') {
      items.push({ name: 'Landlord Portal', path: '/landlords/register', icon: Shield });
    }

    if (profile?.role === 'admin') {
      items.push({ name: 'Admin Dashboard', path: '/admin', icon: Shield });
    }

    items.push(
      { name: 'Settings', path: '/settings', icon: Settings },
      { name: 'Notifications', path: '/notifications', icon: Bell },
      { name: 'Help Center', path: '/help', icon: HelpCircle },
      { name: 'Support Ticket', path: '/support/ticket', icon: MessageSquare }
    );

    return items;
  };

  // Check if a path is active
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-slate-950/95 backdrop-blur-lg border-b border-slate-800/50'
      : 'bg-transparent'
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-gradient-to-r from-gold-500 to-gold-600">
              <Building2 className="h-6 w-6 text-slate-900" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase text-white">
              Edge<span className="text-gold-500">Links</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {/* Using NavLink component */}
            <NavLink to="/">
              <Home className="h-4 w-4 mr-2" />
              Home
            </NavLink>

            <NavLink to="/for-landlords">
              <Building2 className="h-4 w-4 mr-2" />
              For Landlords
            </NavLink>

            <NavLink to="/investors">
              <DollarSign className="h-4 w-4 mr-2" />
              For Investors
            </NavLink>

            <NavLink to="/leaderboard">
              <BarChart3 className="h-4 w-4 mr-2" />
              Leaderboard
            </NavLink>

            {/* Help dropdown using NavLink */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className={`h-10 px-4 text-sm font-medium hover:text-white hover:bg-slate-800/50 ${location.pathname === '/about' || location.pathname === '/help' || location.pathname === '/support/ticket'
                    ? 'text-gold-400 bg-gold-500/10'
                    : 'text-gray-300'
                    }`}
                >
                  <HelpCircle className="h-4 w-4 mr-2" />
                  More
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48 bg-slate-900 border-slate-800">
                <DropdownMenuItem asChild>
                  <Link
                    to="/about"
                    className="cursor-pointer text-gray-300 hover:text-white hover:bg-slate-800 w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Info className="h-4 w-4 mr-2" />
                    About Us
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    to="/help"
                    className="cursor-pointer text-gray-300 hover:text-white hover:bg-slate-800 w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <HelpCircle className="h-4 w-4 mr-2" />
                    Help Center
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    to="/support/ticket"
                    className="cursor-pointer text-gray-300 hover:text-white hover:bg-slate-800 w-full"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Support Ticket
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 text-gray-300 hover:text-white hover:bg-slate-800/50">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gold-500/20 to-gold-600/20 flex items-center justify-center">
                        <User className="h-4 w-4 text-gold-400" />
                      </div>
                      <div className="text-left hidden lg:block">
                        <p className="text-sm font-medium text-white">
                          {profile?.fullName?.split(' ')[0] || 'User'}
                        </p>
                        <p className="text-xs text-gray-500">{profile?.role?.toUpperCase()}</p>
                      </div>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-slate-900 border-slate-800">
                    <DropdownMenuLabel className="text-gray-400">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gold-500/20 to-gold-600/20 flex items-center justify-center">
                          <User className="h-4 w-4 text-gold-400" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{profile?.fullName}</p>
                          <p className="text-xs text-gray-500">{profile?.email}</p>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-slate-800" />

                    {getUserMenuItems().map((item) => (
                      <DropdownMenuItem
                        key={item.path}
                        onClick={() => {
                          navigate(item.path);
                          setIsMenuOpen(false);
                        }}
                        className="cursor-pointer text-gray-300 hover:text-white hover:bg-slate-800"
                      >
                        <item.icon className="h-4 w-4 mr-2" />
                        {item.name}
                      </DropdownMenuItem>
                    ))}

                    <DropdownMenuSeparator className="bg-slate-800" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="cursor-pointer text-red-400 hover:text-red-300 hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Start Campaign Button */}
                <Button
                  onClick={() => {
                    navigate('/campaign/register');
                    setIsMenuOpen(false);
                  }}
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold"
                >
                  Start Campaign
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button
                    variant="ghost"
                    className="text-gray-300 hover:text-white hover:bg-slate-800/50"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link to="/campaign/register">
                  <Button className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold">
                    Start Campaign
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/50">
            <div className="container mx-auto px-4 py-4 space-y-3">
              {/* Main Links using NavLink */}
              <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                <Home className="h-5 w-5 mr-3" />
                Home
              </NavLink>

              <NavLink to="/for-landlords" onClick={() => setIsMenuOpen(false)}>
                <Building2 className="h-5 w-5 mr-3" />
                For Landlords
              </NavLink>

              <NavLink to="/investors" onClick={() => setIsMenuOpen(false)}>
                <DollarSign className="h-5 w-5 mr-3" />
                For Investors
              </NavLink>

              <NavLink to="/leaderboard" onClick={() => setIsMenuOpen(false)}>
                <BarChart3 className="h-5 w-5 mr-3" />
                Leaderboard
              </NavLink>

              {/* Help Links */}
              <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>
                <Info className="h-5 w-5 mr-3" />
                About
              </NavLink>

              <NavLink to="/help" onClick={() => setIsMenuOpen(false)}>
                <HelpCircle className="h-5 w-5 mr-3" />
                Help Center
              </NavLink>

              <NavLink to="/support/ticket" onClick={() => setIsMenuOpen(false)}>
                <MessageSquare className="h-5 w-5 mr-3" />
                Support Ticket
              </NavLink>

              <div className="pt-4 border-t border-slate-800">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    {/* User Info */}
                    <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/30 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-500/20 to-gold-600/20 flex items-center justify-center">
                        <User className="h-5 w-5 text-gold-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{profile?.fullName}</p>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-400 border-gold-500/30 text-xs">
                            {profile?.role?.toUpperCase()}
                          </Badge>
                          <span className="text-xs text-gray-500">{profile?.email}</span>
                        </div>
                      </div>
                    </div>

                    {/* User Menu Items */}
                    {getUserMenuItems().map((item) => (
                      <Button
                        key={item.path}
                        variant="ghost"
                        className="w-full justify-start h-12 text-gray-300 hover:text-white hover:bg-slate-800/50"
                        onClick={() => {
                          navigate(item.path);
                          setIsMenuOpen(false);
                        }}
                      >
                        <item.icon className="h-5 w-5 mr-3" />
                        {item.name}
                      </Button>
                    ))}

                    {/* Start Campaign Button */}
                    <Button
                      className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-12"
                      onClick={() => {
                        navigate('/campaign/register');
                        setIsMenuOpen(false);
                      }}
                    >
                      Start Campaign
                    </Button>

                    {/* Logout */}
                    <Button
                      variant="outline"
                      className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10 h-12"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-5 w-5 mr-3" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link to="/auth" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full border-slate-700 text-gray-300 hover:text-white h-12">
                        Sign In
                      </Button>
                    </Link>
                    <Link to="/campaign/register" onClick={() => setIsMenuOpen(false)}>
                      <Button className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold h-12">
                        Start Campaign
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}