import React from "react";
import { Home as HomeIcon, Search, ShoppingBag, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { useAppContext } from "../context/AppContext";

export default function MobileNav() {
  const { cart } = useAppContext();
  const location = useLocation();
  const cartCount = cart.reduce((a, b) => a + b.quantity, 0);

  const items = [
    { icon: HomeIcon, label: "Home", path: "/" },
    { icon: Search, label: "Shop", path: "/shop" },
    { icon: ShoppingBag, label: "Cart", path: "/cart", count: cartCount },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 premium-blur border-t border-black/5 px-6 py-3">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        {items.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "flex flex-col items-center space-y-1 transition-colors",
              location.pathname === item.path ? "text-accent" : "text-primary/40"
            )}
          >
            <div className="relative">
              <item.icon className="w-6 h-6" />
              {item.count !== undefined && item.count > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                  {item.count}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

