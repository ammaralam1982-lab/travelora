import React, { useState, useEffect } from 'react';
import {
  Compass,
  Search,
  Heart,
  User,
  Menu,
  X,
  Sparkles,
  MapPin,
  Briefcase,
  ShieldAlert,
  MessageCircle,
} from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenUserDashboard: () => void;
  onOpenAdminDashboard: () => void;
  onOpenAIPlanner: () => void;
  onNavigateToSection: (sectionId: string) => void;
  wishlistCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenWishlist,
  onOpenUserDashboard,
  onOpenAdminDashboard,
  onOpenAIPlanner,
  onNavigateToSection,
  wishlistCount,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Destinations', id: 'destinations' },
    { label: 'Tours', id: 'tours' },
    { label: 'Hotels', id: 'hotels' },
    { label: 'Experiences', id: 'experiences' },
    { label: 'Deals', id: 'deals' },
    { label: 'Guides', id: 'guides' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigateToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050B18]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3'
          : 'bg-[#050B18]/60 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleLinkClick('hero')}
          className="flex items-center space-x-2 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F27D26] to-[#D4B483] flex items-center justify-center shadow-lg shadow-[#F27D26]/20 text-white group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tighter uppercase italic text-white group-hover:text-[#F27D26] transition-colors">
              TRAVELORA
            </span>
            <span className="block text-[9px] uppercase tracking-[0.25em] text-[#D4B483] font-medium -mt-1">
              Lux Travel & Tours
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-7">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-[#F5F5F4]/80 hover:text-[#F27D26] text-xs uppercase tracking-widest font-medium transition-colors cursor-pointer relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#F27D26] hover:after:w-full after:transition-all"
            >
              {link.label}
            </button>
          ))}
          {/* AI Trip Planner - Feature Link */}
          <button
            onClick={onOpenAIPlanner}
            className="flex items-center space-x-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#F27D26]/15 text-[#D4B483] border border-[#F27D26]/40 hover:border-[#F27D26] hover:bg-[#F27D26] hover:text-white transition-all shadow-sm cursor-pointer ml-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26] animate-pulse" />
            <span>AI Trip Planner</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* WhatsApp Direct Contact Button - Action Zone */}
          <a
            href="https://wa.me/923001234567?text=Hello!%20I%20would%20like%20to%20inquire%20about%20Travelora%20Luxury%20Tours."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:flex items-center space-x-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500 hover:text-white transition-all shadow-sm cursor-pointer"
            title="Instant WhatsApp Support"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#F5F5F4]/80 hover:text-[#F27D26] hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            title="Search destinations & tours"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="p-2 text-[#F5F5F4]/80 hover:text-[#F27D26] hover:bg-white/5 rounded-full transition-colors cursor-pointer relative"
            title="View Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#F27D26] text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* User Account / Bookings */}
          <button
            onClick={onOpenUserDashboard}
            className="p-2 text-[#F5F5F4]/80 hover:text-[#F27D26] hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            title="My Account & Bookings"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Admin Panel Link */}
          <button
            onClick={onOpenAdminDashboard}
            className="hidden sm:flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-[#F5F5F4]/60 hover:text-white border border-white/10 rounded-lg hover:border-[#F27D26]/50 transition-all cursor-pointer"
            title="Admin Portal"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-[#D4B483]" />
            <span>Admin</span>
          </button>

          {/* Primary CTA */}
          <button
            onClick={onOpenAIPlanner}
            className="hidden sm:inline-flex items-center space-x-2 px-6 py-2.5 border border-[#F27D26] text-[#F27D26] hover:bg-[#F27D26] hover:text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer active:scale-95 shadow-lg shadow-[#F27D26]/10"
          >
            <Compass className="w-4 h-4" />
            <span>Plan My Trip</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-4 pb-6 space-y-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-amber-300 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex flex-col space-y-2">
            <button
              onClick={() => {
                onOpenAIPlanner();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Trip Builder</span>
            </button>

            <a
              href="https://wa.me/923001234567?text=Hello!%20I%20would%20like%20to%20inquire%20about%20Travelora%20Luxury%20Tours."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              onClick={() => {
                onOpenAdminDashboard();
                setMobileMenuOpen(false);
              }}
              className="w-full text-center py-2 text-xs text-slate-400 hover:text-slate-200"
            >
              Admin Dashboard Portal
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
