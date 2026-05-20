import React, { useState } from 'react';
import { Compass, Palmtree, Heart, Calendar, Menu, X, User, LogOut } from 'lucide-react';
import { Booking, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: 'home' | 'villas' | 'favorites' | 'bookings';
  setActiveTab: (tab: 'home' | 'villas' | 'favorites' | 'bookings') => void;
  favoritesCount: number;
  bookings: Booking[];
  openBookings: () => void;
  currentUser: UserProfile | null;
  onLogout: () => void;
}

interface NavItem {
  id: 'home' | 'villas' | 'favorites' | 'bookings';
  label: string;
  icon: any;
  count?: number;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  favoritesCount,
  bookings,
  openBookings,
  currentUser,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'villas', label: 'Private Villas', icon: Palmtree },
    { id: 'favorites', label: 'Favorites', icon: Heart, count: favoritesCount },
    { id: 'bookings', label: 'My Bookings', icon: Calendar, count: bookings.length },
  ];


  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 dark:bg-stone-900/95 backdrop-blur-xl border-b border-stone-200/40 dark:border-stone-800/60 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        {/* Brand */}
        <button
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif text-2xl text-primary dark:text-luxury-accent font-semibold tracking-tight cursor-pointer hover:opacity-90 transition-opacity"
        >
          Ethereal Retreats
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-6 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 font-sans text-xs uppercase tracking-widest font-semibold px-3 py-2 rounded transition-all duration-300 pointer-events-auto cursor-pointer ${
                    isActive
                      ? 'text-primary dark:text-luxury-accent border-b-2 border-primary dark:border-luxury-accent pb-1 font-bold'
                      : 'text-stone-600 dark:text-stone-300 hover:text-primary dark:hover:text-luxury-accent hover:bg-stone-50/50 dark:hover:bg-stone-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${item.id === 'favorites' && isActive ? 'fill-primary dark:fill-luxury-accent' : ''}`} />
                  <span>{item.label}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="ml-1 bg-primary dark:bg-primary-light text-white text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-sans">
                      {item.count}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Brand Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setActiveTab('bookings');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden md:flex bg-primary hover:bg-primary-dark dark:bg-primary-light dark:hover:bg-primary text-white font-sans text-[10px] uppercase tracking-widest px-5 py-2.5 rounded transition-all shadow-sm active:scale-95 cursor-pointer font-bold"
          >
            Manage Trips
          </button>

          {/* Elegant Account Dropdown */}
          <div className="relative z-[60]">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 text-stone-600 dark:text-stone-300 hover:text-primary dark:hover:text-luxury-accent transition-all p-1.5 rounded-full hover:bg-stone-50/50 dark:hover:bg-stone-800/50 cursor-pointer"
            >
              <div className="bg-primary/15 dark:bg-primary-light/15 text-primary dark:text-luxury-accent w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs select-none shadow-inner border border-primary/10">
                {currentUser?.avatar || (currentUser?.name ? currentUser.name.charAt(0) : 'U')}
              </div>
              <span className="hidden lg:inline text-xs font-semibold font-sans tracking-wide max-w-[120px] truncate text-stone-700 dark:text-stone-200">
                {currentUser?.name || "Guest"}
              </span>
            </button>

            <AnimatePresence>
              {showUserDropdown && (
                <>
                  {/* Invisible backdrop to dismiss with a click anywhere */}
                  <div className="fixed inset-0 z-40" onClick={() => setShowUserDropdown(false)} />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute right-0 mt-3 w-64 rounded-xl bg-white dark:bg-stone-900 border border-stone-200/50 dark:border-stone-800 shadow-xl py-3 z-50 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-stone-100 dark:border-stone-800 mb-2">
                      <p className="font-sans text-xs font-bold text-stone-800 dark:text-stone-100 truncate">
                        {currentUser?.name}
                      </p>
                      <p className="font-sans text-[10px] text-stone-400 truncate">
                        {currentUser?.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setActiveTab('bookings');
                        setShowUserDropdown(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium font-sans text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-primary dark:hover:text-luxury-accent transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>My Bookings</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('favorites');
                        setShowUserDropdown(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium font-sans text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 hover:text-primary dark:hover:text-luxury-accent transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 shrink-0" />
                      <span>Curated Wishlists</span>
                    </button>

                    <div className="border-t border-stone-100 dark:border-stone-800 my-2" />

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onLogout();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold font-sans text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 shrink-0" />
                      <span>Log Out Securely</span>
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden text-stone-600 dark:text-stone-300 hover:text-primary dark:hover:text-luxury-accent transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200/50 dark:border-stone-800/50 bg-white/95 dark:bg-stone-900/95 backdrop-blur-2xl animate-fade-in absolute w-full left-0 shadow-lg">
          <ul className="px-6 py-6 space-y-4">
            <li className="px-4 py-2.5 bg-stone-50 dark:bg-stone-800/30 rounded-lg">
              <p className="font-sans text-xs font-bold text-stone-800 dark:text-stone-100 truncate">{currentUser?.name}</p>
              <p className="font-sans text-[10px] text-stone-400 truncate mt-0.5">{currentUser?.email}</p>
            </li>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between w-full font-sans text-sm uppercase tracking-wider font-semibold py-2.5 px-4 rounded ${
                      isActive ? 'bg-primary/10 dark:bg-luxury-accent/10 text-primary dark:text-luxury-accent font-bold' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.count !== undefined && item.count > 0 && (
                      <span className="bg-primary dark:bg-primary-light text-white text-xs px-2 py-0.5 rounded-full">
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
            
            <li className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setActiveTab('bookings');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-primary hover:bg-primary-dark dark:bg-primary-light dark:hover:bg-primary text-white font-sans text-xs uppercase tracking-widest py-3 rounded text-center block shadow-sm font-bold"
              >
                Instant Bookings Dashboard
              </button>
              
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onLogout();
                }}
                className="w-full bg-red-50 hover:bg-red-100 dark:bg-red-950/10 text-red-600 font-sans text-xs uppercase tracking-widest py-3 rounded text-center block font-bold mt-1 flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
