import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { PRODUCTS } from "../data";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const { cart, wishlist, searchQuery, setSearchQuery } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);
  const wishlistCount = wishlist.length;
  const isHome = location.pathname === "/";

  const suggestions = PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchVal.toLowerCase()) || 
    p.category.toLowerCase().includes(searchVal.toLowerCase())
  ).slice(0, 5);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
  ];

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-16",
        scrolled ? "premium-blur border-b border-black/5 bg-white/80" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="md:hidden">
            <Menu className="w-6 h-6 cursor-pointer" />
          </div>

          <Link 
            to="/"
            className="flex-shrink-0 cursor-pointer"
          >
            <span className={cn(
              "font-serif text-2xl font-bold tracking-tighter transition-colors",
              !scrolled && isHome ? "text-white" : "text-primary"
            )}>AURA LUXE</span>
          </Link>

          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={cn(
                  "text-xs uppercase tracking-widest font-bold transition-all duration-300 relative py-1",
                  !scrolled && isHome ? "text-white/80 hover:text-white" : "text-primary/60 hover:text-primary",
                  location.pathname === item.path && "text-accent border-b border-accent"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-5">
            <button 
              className={cn("transition-colors", !scrolled && isHome ? "text-white hover:text-accent" : "hover:text-accent")}
              onClick={() => setIsSearchOpen(true)}
            >
              <Search className="w-5 h-5" />
            </button>
            <Link 
              to="/profile"
              className={cn("relative transition-colors", !scrolled && isHome ? "text-white hover:text-accent" : "hover:text-accent")}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link 
              to="/cart"
              className={cn("relative transition-colors", !scrolled && isHome ? "text-white hover:text-accent" : "hover:text-accent")}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className={cn(
                  "absolute -top-1 -right-1 text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full font-bold",
                  !scrolled && isHome ? "bg-accent" : "bg-primary"
                )}>
                  {cartCount}
                </span>
              )}
            </Link>
            <Link 
              to="/profile"
              className={cn("transition-colors hidden sm:block", !scrolled && isHome ? "text-white hover:text-accent" : "hover:text-accent")}
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-white pt-32 px-4 shadow-[0_0_50px_rgba(0,0,0,0.1)]"
          >
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 right-8 p-2 hover:bg-black/5 rounded-full transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="max-w-3xl mx-auto space-y-12">
              <div className="relative">
                <input 
                  autoFocus
                  type="text" 
                  placeholder="TYPE TO SEARCH..." 
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      setSearchQuery(searchVal);
                      setIsSearchOpen(false);
                      navigate("/shop");
                    }
                  }}
                  className="w-full text-4xl md:text-6xl font-serif font-bold border-b border-black/10 focus:outline-none focus:border-accent py-4 placeholder:text-black/5 uppercase tracking-tighter"
                />
              </div>

              {searchVal.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Suggested for you</p>
                  <div className="space-y-4">
                    {suggestions.map(p => (
                      <div 
                        key={p.id} 
                        className="flex items-center justify-between group cursor-pointer border-b border-black/5 pb-4 last:border-0"
                        onClick={() => { navigate(`/product/${p.id}`); setIsSearchOpen(false); }}
                      >
                        <div className="flex items-center gap-6">
                          <img src={p.image} className="w-12 h-16 object-cover bg-gray-50" referrerPolicy="no-referrer" />
                          <div>
                            <h4 className="font-bold group-hover:text-accent transition-colors">{p.name}</h4>
                            <p className="text-[10px] uppercase tracking-widest text-primary/30">{p.category}</p>
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                      </div>
                    ))}
                    {suggestions.length === 0 && (
                      <p className="text-xl font-serif italic text-primary/30">No matches found for "{searchVal}"</p>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

