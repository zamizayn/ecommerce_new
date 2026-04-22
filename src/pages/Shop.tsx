import React, { useState, useMemo } from "react";
import { ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Category } from "../types";
import { CATEGORIES, PRODUCTS } from "../data";
import ProductCard from "../components/ui/ProductCard";
import { useAppContext } from "../context/AppContext";

export default function Shop() {
  const { searchQuery, setSearchQuery } = useAppContext();
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [sortBy, setSortBy] = useState("newest");

  const filtered = useMemo(() => {
    let result = PRODUCTS;

    if (activeCategory !== "All") {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }
    
    if (sortBy === "price-low") result = [...result].sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    if (sortBy === "price-high") result = [...result].sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    if (sortBy === "popularity") result = [...result].sort((a, b) => b.reviewsCount - a.reviewsCount);
    
    return result;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-6 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">Our Collection</h1>
        <p className="text-primary/60 font-light">Explore a world where silence speaks volumes. Every piece is a testament to the art of craftsmanship and minimalist design.</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between border-y border-black/5 py-8">
        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/30" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-black/10 rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeCategory === cat 
                ? "bg-primary text-white" 
                : "bg-black/5 text-primary/60 hover:bg-black/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="relative min-w-[180px] w-full md:w-auto">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full appearance-none bg-white border border-black/10 px-4 py-2 pr-10 text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-accent cursor-pointer"
          >
            <option value="newest">Sort by: Newest</option>
            <option value="popularity">Sort by: Popularity</option>
            <option value="price-low">Sort by: Price Low-High</option>
            <option value="price-high">Sort by: Price High-Low</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
              />
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-32 space-y-4">
          <p className="text-xl font-serif">No products found</p>
          <button onClick={() => { setActiveCategory("All"); setSearchQuery(""); }} className="text-accent underline uppercase tracking-widest font-bold text-xs">Clear all filters</button>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center pt-12">
        <div className="flex items-center space-x-2">
          <button className="w-10 h-10 flex items-center justify-center bg-primary text-white font-bold text-xs">1</button>
          <button className="w-10 h-10 flex items-center justify-center hover:bg-black/5 font-bold text-xs">2</button>
          <button className="w-10 h-10 flex items-center justify-center hover:bg-black/5 font-bold text-xs">3</button>
          <span className="px-2">...</span>
          <button className="w-10 h-10 flex items-center justify-center hover:bg-black/5 font-bold text-xs">12</button>
        </div>
      </div>
    </div>
  );
}

