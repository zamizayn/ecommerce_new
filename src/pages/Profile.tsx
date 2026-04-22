import React, { useState } from "react";
import { Package, Heart, MapPin, User, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";
import ProductCard from "../components/ui/ProductCard";
import { useAppContext } from "../context/AppContext";
import { PRODUCTS } from "../data";

export default function Profile() {
  const navigate = useNavigate();
  const { wishlist } = useAppContext();
  const [activeSubView, setActiveSubView] = useState<"dashboard" | "orders" | "wishlist" | "addresses" >("dashboard");

  const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: User },
    { id: "orders", label: "Orders History", icon: Package },
    { id: "wishlist", label: "My Wishlist", icon: Heart, count: wishlistItems.length },
    { id: "addresses", label: "Saved Addresses", icon: MapPin },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-12">My Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSubView(item.id as any)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-sm transition-all",
                activeSubView === item.id ? "bg-primary text-white" : "hover:bg-black/5 text-primary/60"
              )}
            >
              <div className="flex items-center gap-4">
                <item.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {item.count !== undefined && item.count > 0 && (
                <span className={cn("text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold", activeSubView === item.id ? "bg-white text-primary" : "bg-primary text-white")}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
          <button className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-50 transition-all">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Log out</span>
          </button>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 min-h-[500px]">
          {activeSubView === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="bg-[#F9F9F9] p-8 border border-black/5 rounded-sm">
                <h3 className="text-sm font-bold uppercase tracking-widest text-accent mb-6">Profile Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-primary/30 font-bold">Full Name</p>
                    <p className="font-medium">Aura Merchant</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] uppercase tracking-widest text-primary/30 font-bold">Email Address</p>
                    <p className="font-medium">hello@auramat.com</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="border border-black/5 p-6 rounded-sm space-y-4">
                    <div className="flex justify-between items-center">
                       <Package className="w-6 h-6 text-accent" />
                       <span className="text-xs font-bold uppercase tracking-widest bg-accent/10 px-2 py-1 text-accent">Latest Order</span>
                    </div>
                    <p className="text-xs text-primary/60">Ordered on March 24, 2026</p>
                    <p className="font-bold">#ORD-9921 — In Transit</p>
                    <button className="text-xs underline font-bold uppercase tracking-widest">Track Order</button>
                 </div>
                 <div className="border border-black/5 p-6 rounded-sm space-y-4">
                    <div className="flex justify-between items-center">
                       <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <p className="text-xs text-primary/60">Primary Address</p>
                    <p className="font-bold">221B Baker St, London, NW1 6XE, UK</p>
                    <button className="text-xs underline font-bold uppercase tracking-widest">Manage Addresses</button>
                 </div>
              </div>
            </motion.div>
          )}

          {activeSubView === "wishlist" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
               {wishlistItems.length > 0 ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {wishlistItems.map(item => (
                      <ProductCard key={item.id} product={item} />
                    ))}
                 </div>
               ) : (
                 <div className="py-20 text-center space-y-6">
                    <Heart className="w-16 h-16 text-primary/10 mx-auto" />
                    <p className="text-primary/60 font-light">Your wishlist is currently empty.</p>
                    <button onClick={() => navigate("/shop")} className="text-accent underline font-bold uppercase tracking-widest text-xs">Explore Shop</button>
                 </div>
               )}
            </motion.div>
          )}

          {activeSubView === "orders" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border border-black/5 rounded-sm gap-4">
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-16 bg-black/5 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold">Order #9921{i}</h4>
                      <p className="text-xs text-primary/40 leading-relaxed italic">Delivered on Feb 12, 2026 • 2 items • $145.00</p>
                    </div>
                  </div>
                  <div className="flex gap-4 w-full md:w-auto">
                    <button className="flex-grow md:flex-initial px-6 py-2 border border-black/10 text-[10px] font-bold uppercase tracking-widest hover:border-primary transition-colors">Details</button>
                    <button className="flex-grow md:flex-initial px-6 py-2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors">Invoice</button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeSubView === "addresses" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="p-6 border-2 border-accent bg-accent/5 rounded-sm relative">
                    <span className="absolute top-4 right-4 bg-accent text-white text-[8px] font-bold uppercase px-2 py-1 tracking-widest">Default</span>
                    <h4 className="font-bold mb-2 uppercase tracking-widest text-xs">Home</h4>
                    <p className="text-sm text-primary/60 leading-relaxed font-light">221B Baker St<br />London, NW1 6XE<br />United Kingdom</p>
                    <div className="mt-6 flex gap-4">
                       <button className="text-[10px] font-bold uppercase underline">Edit</button>
                       <button className="text-[10px] font-bold uppercase underline text-red-500">Delete</button>
                    </div>
                 </div>
                 <button className="p-6 border border-dashed border-black/20 rounded-sm flex flex-col items-center justify-center gap-4 text-primary/40 hover:text-accent hover:border-accent transition-all group">
                    <MapPin className="w-8 h-8 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Add New Address</span>
                 </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

