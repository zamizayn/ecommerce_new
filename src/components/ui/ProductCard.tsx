import React from "react";
import { ShoppingBag, Eye, Heart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Product } from "../../types";
import { formatPrice, cn } from "../../lib/utils";
import { useAppContext } from "../../context/AppContext";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useAppContext();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={cn("group relative", className)}
    >
      {/* Image Container */}
      <div 
        className="aspect-[3/4] overflow-hidden bg-gray-100 rounded-sm relative cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.onSale && (
            <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
              Sale
            </span>
          )}
          {product.isTrending && (
            <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1">
              Trending
            </span>
          )}
        </div>

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-300 transform"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-colors shadow-lg translate-y-4 group-hover:translate-y-0 duration-500 transform"
          >
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1">
        <div className="flex justify-between items-start">
          <div className="flex-grow">
            <p className="text-[10px] uppercase tracking-widest text-primary/40 font-bold">{product.category}</p>
            <h3 
              className="text-sm font-medium hover:text-accent cursor-pointer transition-colors"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              {product.name}
            </h3>
          </div>
          <button 
            onClick={() => toggleWishlist(product.id)}
            className={cn(
              "text-primary/20 hover:text-accent transition-colors",
              isWishlisted && "text-accent"
            )}
          >
            <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
          </button>
        </div>
        
        <div className="flex items-center space-x-2">
          {product.onSale ? (
            <>
              <span className="text-sm font-bold text-accent">{formatPrice(product.salePrice!)}</span>
              <span className="text-xs text-primary/30 line-through">{formatPrice(product.price)}</span>
            </>
          ) : (
            <span className="text-sm font-bold">{formatPrice(product.price)}</span>
          )}
        </div>

        <div className="flex items-center text-[10px] space-x-1">
          <div className="flex text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={cn("w-3 h-3 fill-current", i >= Math.floor(product.rating) && "opacity-30")} />
            ))}
          </div>
          <span className="text-primary/40">({product.reviewsCount})</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
