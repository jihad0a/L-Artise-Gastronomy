import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Menu as MenuIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm shadow-emerald-900/5">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-8 py-6">
        <Link to="/" className="text-2xl font-headline italic text-primary">
          L'Artiste Gastronomy
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "font-label uppercase tracking-widest text-xs transition-colors",
                location.pathname === link.path 
                  ? "text-primary font-semibold border-b-2 border-primary pb-1" 
                  : "text-neutral-600 hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="hidden md:block">
          <Link 
            to="/reservations"
            className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-lg font-label font-bold transition-all transform active:scale-95 duration-200 ease-in-out shadow-lg shadow-primary/20"
          >
            Book a Table
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-outline-variant/10 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "font-label uppercase tracking-widest text-sm transition-colors",
                    location.pathname === link.path ? "text-primary font-bold" : "text-neutral-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/reservations"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-primary text-on-primary text-center py-4 rounded-lg font-label font-bold uppercase tracking-widest text-xs"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
