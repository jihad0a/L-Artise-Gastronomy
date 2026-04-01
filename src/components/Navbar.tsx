import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Menu as MenuIcon, X } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

export const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled 
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-emerald-900/5 py-4" 
          : "bg-transparent py-6"
      )}
    >
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-primary origin-left z-[60]"
        style={{ scaleX }}
      />

      <nav className="flex justify-between items-center max-w-7xl mx-auto px-8">
        <Link 
          to="/" 
          className={cn(
            "text-2xl font-headline italic transition-colors duration-300",
            isScrolled || location.pathname !== '/' ? "text-primary" : "text-white"
          )}
        >
          L'Artiste Gastronomy
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "relative font-label uppercase tracking-widest text-xs transition-colors duration-300 py-2",
                location.pathname === link.path 
                  ? (isScrolled || location.pathname !== '/' ? "text-primary font-semibold" : "text-white font-semibold")
                  : (isScrolled || location.pathname !== '/' ? "text-neutral-600 hover:text-primary" : "text-white/70 hover:text-white")
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-underline"
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-0.5",
                    isScrolled || location.pathname !== '/' ? "bg-primary" : "bg-white"
                  )}
                  initial={false}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>
        
        <div className="hidden md:block">
          <Link 
            to="/reservations"
            className={cn(
              "px-8 py-3 rounded-lg font-label font-bold transition-all transform active:scale-95 duration-200 ease-in-out shadow-lg",
              isScrolled || location.pathname !== '/'
                ? "bg-primary hover:bg-primary-container text-on-primary shadow-primary/20"
                : "bg-white text-primary hover:bg-white/90 shadow-white/10"
            )}
          >
            Book a Table
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={cn(
            "md:hidden p-2 transition-colors",
            isScrolled || location.pathname !== '/' ? "text-primary" : "text-white"
          )}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white border-t border-outline-variant/10 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "font-label uppercase tracking-widest text-sm transition-colors block",
                      location.pathname === link.path ? "text-primary font-bold" : "text-neutral-600"
                    )}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
              >
                <Link 
                  to="/reservations"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-primary text-on-primary text-center py-4 rounded-lg font-label font-bold uppercase tracking-widest text-xs block"
                >
                  Book a Table
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
