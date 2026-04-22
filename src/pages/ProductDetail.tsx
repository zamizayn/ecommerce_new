import React, { useState } from "react";
import { Star, Shield, Truck, RefreshCw, Heart, ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useParams, useNavigate } from "react-router-dom";
import { formatPrice, cn } from "../lib/utils";
import ProductCard from "../components/ui/ProductCard";
import { PRODUCTS } from "../data";
import { useAppContext } from "../context/AppContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useAppContext();
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return (
    <div className="py-32 text-center space-y-6">
      <h2 className="text-3xl font-serif font-bold">Product not found</h2>
      <button onClick={() => navigate("/shop")} className="text-accent underline uppercase tracking-widest font-bold text-xs">Back to Shop</button>
    </div>
  );

  const isWishlisted = wishlist.includes(product.id);
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-24">
      {/* Product Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left: Gallery */}
        <div className="space-y-6">
          <div className="aspect-[4/5] bg-gray-50 overflow-hidden relative rounded-sm">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImg}
                src={product.gallery[selectedImg] || product.image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            {/* Nav Arrows */}
            <button 
              onClick={() => setSelectedImg(prev => Math.max(0, prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setSelectedImg(prev => Math.min((product.gallery?.length || 1) - 1, prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            {(product.gallery || [product.image]).map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className={cn(
                  "w-24 aspect-[4/5] overflow-hidden flex-shrink-0 border-2 transition-all",
                  selectedImg === i ? "border-accent opacity-100" : "border-transparent opacity-50"
                )}
              >
                <img src={img} className="w-full h-full object-cover" alt={`Thumb ${i}`} referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{product.category}</p>
              <button 
                onClick={() => toggleWishlist(product.id)}
                className={cn("p-2 rounded-full border transition-colors", isWishlisted ? "bg-accent/10 border-accent text-accent" : "border-black/10 hover:border-accent hover:text-accent")}
              >
                <Heart className={cn("w-5 h-5", isWishlisted && "fill-current")} />
              </button>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight leading-tight">{product.name}</h1>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4 fill-current", i >= Math.floor(product.rating) && "opacity-30")} />
                ))}
                <span className="text-sm font-bold ml-2 text-primary">{product.rating}</span>
              </div>
              <span className="text-primary/30 text-sm">{product.reviewsCount} verified reviews</span>
            </div>
          </div>

          <div className="space-y-2">
             {product.onSale ? (
              <div className="flex items-center gap-3">
                <span className="text-3xl font-serif font-bold text-accent">{formatPrice(product.salePrice!)}</span>
                <span className="text-xl text-primary/30 line-through font-serif">{formatPrice(product.price)}</span>
                <span className="bg-accent/10 text-accent text-[10px] font-bold px-2 py-1 uppercase tracking-widest">Saving {((1 - product.salePrice!/product.price)*100).toFixed(0)}%</span>
              </div>
            ) : (
              <span className="text-3xl font-serif font-bold">{formatPrice(product.price)}</span>
            )}
          </div>

          <p className="text-primary/60 font-light leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants.map((v) => (
            <div key={v.name} className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest">{v.name}: <span className="text-accent font-normal uppercase tracking-normal">Please Select</span></p>
              <div className="flex flex-wrap gap-2">
                {v.options.map((opt) => (
                  <button key={opt} className="px-4 py-2 border border-black/10 text-xs font-medium hover:border-accent hover:text-accent transition-colors">
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <div className="flex items-center border border-black/10 px-4 h-14">
              <button onClick={() => setQuantity(prev => Math.max(1, prev - 1))} className="p-2 hover:text-accent"><Minus className="w-4 h-4" /></button>
              <span className="w-12 text-center font-bold">{quantity}</span>
              <button onClick={() => setQuantity(prev => prev + 1)} className="p-2 hover:text-accent"><Plus className="w-4 h-4" /></button>
            </div>
            <button 
              onClick={() => addToCart(product, quantity)}
              className="flex-grow bg-primary text-white h-14 uppercase tracking-widest font-bold text-xs hover:bg-accent transition-colors"
            >
              Add to Bag
            </button>
            <button 
              onClick={() => { addToCart(product, quantity); navigate("/cart"); }}
              className="px-10 border border-primary h-14 uppercase tracking-widest font-bold text-xs hover:bg-primary hover:text-white transition-colors"
            >
              Buy it Now
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-10 border-t border-black/5">
            <div className="flex items-start space-x-3">
              <Truck className="w-5 h-5 text-accent" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest">Free Shipping</p>
                <p className="text-[10px] text-primary/40">On orders over $250</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <RefreshCw className="w-5 h-5 text-accent" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest">30 Day Returns</p>
                <p className="text-[10px] text-primary/40">No questions asked</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="w-5 h-5 text-accent" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest">Secure Checkout</p>
                <p className="text-[10px] text-primary/40">SSL encrypted payment</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs / Info Sections */}
      <div className="border-t border-black/5 pt-12">
        <div className="flex space-x-12 mb-8 border-b border-black/5">
          {["description", "specifications", "shipping"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "pb-4 text-xs font-bold uppercase tracking-widest transition-all relative",
                activeTab === tab ? "text-primary" : "text-primary/30"
              )}
            >
              {tab}
              {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
            </button>
          ))}
        </div>
        <div className="max-w-3xl prose prose-sm">
          {activeTab === "description" && (
            <div className="space-y-4 font-light text-primary/70 leading-relaxed">
              <p>Elevate your lifestyle with the {product.name}. Designed in our London studio, this piece combines form and function in perfect harmony. Every detail, from the material choice to the finishing touches, has been considered to provide a premium experience.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Artisanally produced in small batches</li>
                <li>Premium grade materials with low environmental impact</li>
                <li>Designed for longevity and timeless style</li>
              </ul>
            </div>
          )}
          {activeTab === "specifications" && (
            <div className="grid grid-cols-2 gap-4 text-sm font-light">
               <div className="border-b border-black/5 py-2 flex justify-between"><span className="font-bold">Material</span> <span>Pure Silk / Grade A Wool</span></div>
               <div className="border-b border-black/5 py-2 flex justify-between"><span className="font-bold">Dimensions</span> <span>Standard Adult</span></div>
               <div className="border-b border-black/5 py-2 flex justify-between"><span className="font-bold">Origin</span> <span>European Union</span></div>
               <div className="border-b border-black/5 py-2 flex justify-between"><span className="font-bold">Weight</span> <span>0.45 kg</span></div>
            </div>
          )}
          {activeTab === "shipping" && (
            <div className="space-y-4 font-light text-primary/70 text-sm">
              <p>We provide tracked worldwide shipping. Standard delivery takes 3-5 business days within the US, and 7-14 days internationally.</p>
              <p>Express shipping is available at checkout for urgent orders.</p>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Curated For You</span>
            <h2 className="text-4xl font-serif font-bold">Related Pieces</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

