import React from 'react';
import { Instagram, Twitter, Facebook, MessageSquare } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#064e3b] text-white w-full py-16 px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="text-xl font-headline italic">L'Artiste Gastronomy</div>
          <p className="text-emerald-100/60 font-body text-sm leading-relaxed">
            A destination for culinary innovation and timeless elegance.
          </p>
        </div>
        
        <div>
          <h5 className="text-amber-500 font-label font-bold uppercase tracking-widest text-xs mb-6">Service</h5>
          <ul className="space-y-3">
            <li><a href="/" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Home</a></li>
            <li><a href="/menu" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Menu</a></li>
            <li><a href="/reservations" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Reservations</a></li>
            <li><a href="/blog" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Blog</a></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-amber-500 font-label font-bold uppercase tracking-widest text-xs mb-6">Experience</h5>
          <ul className="space-y-3">
            <li><a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Privacy Policy</a></li>
            <li><a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Terms of Service</a></li>
            <li><a href="/contact" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">Contact</a></li>
            <li><a href="mailto:info@lartiste.com" className="text-emerald-100/60 hover:text-amber-400 transition-all text-sm">info@lartiste.com</a></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-amber-500 font-label font-bold uppercase tracking-widest text-xs mb-6">Socials</h5>
          <div className="flex gap-4">
            <a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-emerald-100/60 hover:text-amber-400 transition-colors"><MessageSquare className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-emerald-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body text-sm tracking-wide text-emerald-50/80">
          © 2026 L'Artiste Gastronomy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
