import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileNav from "./MobileNav";
import { useAppContext } from "../context/AppContext";

export default function RootLayout() {
  const { toast } = useAppContext();
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 30, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-20 left-1/2 z-[100] premium-blur border border-black/5 bg-white/80 px-6 py-3 shadow-xl rounded-full"
          >
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      
      <main className="flex-grow pt-16 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
