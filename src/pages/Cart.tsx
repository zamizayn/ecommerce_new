import React from "react";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../lib/utils";
import { useAppContext } from "../context/AppContext";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQuantity, removeFromCart } = useAppContext();

  const subtotal = cart.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0);
  const shipping = subtotal > 250 ? 0 : 25;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10 text-primary/20" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold">Your bag is empty</h1>
          <p className="text-primary/60 font-light max-w-sm mx-auto">Looks like you haven't added anything to your cart yet. Explore our latest pieces and find something unique.</p>
        </div>
        <button 
          onClick={() => navigate("/shop")}
          className="bg-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors"
        >
          Explore Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-12">Shopping Bag</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-6 py-6 border-b border-black/5">
              <div className="w-24 h-32 bg-gray-50 flex-shrink-0 cursor-pointer" onClick={() => navigate(`/product/${item.id}`)}>
                <img src={item.image} className="w-full h-full object-cover rounded-sm" alt={item.name} referrerPolicy="no-referrer" />
              </div>
              
              <div className="flex-grow flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1">{item.category}</p>
                    <h3 className="font-bold text-lg hover:text-accent cursor-pointer" onClick={() => navigate(`/product/${item.id}`)}>{item.name}</h3>
                    <p className="text-xs text-primary/40 mt-1">One size / Universal</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-primary/20 hover:text-red-500 transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex items-center border border-black/10 px-2 h-10">
                    <button onClick={() => updateCartQuantity(item.id, -1)} className="p-1 hover:text-accent"><Minus className="w-3 h-3" /></button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, 1)} className="p-1 hover:text-accent"><Plus className="w-3 h-3" /></button>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{formatPrice((item.salePrice || item.price) * item.quantity)}</p>
                    {item.quantity > 1 && (
                      <p className="text-[10px] text-primary/30 uppercase tracking-widest mt-1">
                        {formatPrice(item.salePrice || item.price)} each
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button 
            onClick={() => navigate("/shop")}
            className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest hover:text-accent transition-colors py-4"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Summary Side - Sticky */}
        <div className="lg:col-span-1">
          <div className="bg-[#F9F9F9] p-8 space-y-8 sticky top-24 border border-black/5">
            <h2 className="text-xl font-serif font-bold">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-primary/60">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-primary/60">Estimated Shipping</span>
                <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-primary/60">Estimated Tax</span>
                <span>Calculated at checkout</span>
              </div>
            </div>

            <div className="pt-6 border-t border-black/5 flex justify-between items-end">
              <span className="font-bold uppercase tracking-widest text-xs">Estimated Total</span>
              <span className="text-2xl font-serif font-bold">{formatPrice(total)}</span>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-4 border border-black/10">
                 <p className="text-[10px] uppercase font-bold tracking-widest mb-2">Discount Code</p>
                 <div className="flex gap-2">
                    <input type="text" placeholder="AURA10" className="flex-grow text-xs uppercase tracking-widest px-2 py-2 border-b border-black/10 outline-none focus:border-accent" />
                    <button className="text-[10px] font-bold uppercase tracking-widest text-accent hover:text-primary">Apply</button>
                 </div>
              </div>
              <button 
                onClick={() => navigate("/checkout")}
                className="w-full bg-primary text-white py-5 font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors"
              >
                Proceed to Checkout
              </button>
            </div>

            <p className="text-[10px] text-center text-primary/40 uppercase tracking-[0.1em]">
              By proceeding to checkout you agree to our <br /> <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

