import React from "react";
import { Instagram, Twitter, Facebook } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-6">
          <h2 className="font-serif text-2xl font-bold tracking-tighter">AURA LUXE</h2>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Designing quiet luxury for the modern individual. Minimalist, sustainable, and timeless.
          </p>
          <div className="flex space-x-4">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-accent transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Quick Links</h3>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/" className="hover:text-white transition-colors block">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors block">Shop All</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors block">New Arrivals</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors block">My Account</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Support</h3>
          <ul className="space-y-4 text-sm text-white/60">
            <li><button className="hover:text-white transition-colors text-left">Shipping Policy</button></li>
            <li><button className="hover:text-white transition-colors text-left">Returns & Exchanges</button></li>
            <li><button className="hover:text-white transition-colors text-left">FAQs</button></li>
            <li><button className="hover:text-white transition-colors text-left">Contact Us</button></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-accent">Newsletter</h3>
          <p className="text-sm text-white/60">Subscribe to get special offers and early access.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-accent transition-colors"
            />
            <button className="bg-accent px-4 py-2 text-primary font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 text-center">
        <p className="text-white/40 text-[10px] uppercase tracking-widest">
          © 2026 Aura Luxe. All rights reserved. Designed for excellence.
        </p>
      </div>
    </footer>
  );
}

