import React, { useState } from "react";
import { CheckCircle2, ChevronLeft, CreditCard, Truck, Wallet, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { formatPrice } from "../lib/utils";
import { useAppContext } from "../context/AppContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useAppContext();
  const [step, setStep] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0);
  const shipping = subtotal > 250 ? 0 : 25;
  const total = subtotal + shipping;

  const handleOrder = () => {
    setIsOrdered(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#c5a059", "#121212", "#ffffff"]
    });
    setTimeout(() => {
      clearCart();
    }, 2000);
  };

  if (isOrdered) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center space-y-8">
        <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           className="w-24 h-24 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold">Thank you, Aura.</h1>
          <p className="text-primary/60 font-light leading-relaxed">Your order #77129 has been placed successfully. We've sent a confirmation email to your inbox.</p>
        </div>
        <button 
          onClick={() => navigate("/")}
          className="bg-primary text-white px-10 py-4 font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (cart.length === 0 && !isOrdered) {
    return (
      <div className="max-w-xl mx-auto px-4 py-32 text-center space-y-8">
        <h1 className="text-4xl font-serif font-bold">Checkout is empty</h1>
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
      <div className="flex items-center gap-4 mb-12">
        <button onClick={() => setStep(prev => Math.max(1, prev - 1))} className="p-2 border border-black/5 rounded-full hover:bg-black/5 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-3xl font-serif font-bold">Secure Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left: Forms */}
        <div className="space-y-12">
          {/* Step Indicators */}
          <div className="flex gap-4">
            {[1, 2, 3].map(s => (
              <div key={s} className={`h-1 flex-grow rounded-full transition-colors ${s <= step ? "bg-accent" : "bg-black/5"}`} />
            ))}
          </div>

          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <h2 className="text-xl font-bold flex items-center gap-3 italic font-serif"> <span className="not-italic inline-flex w-6 h-6 bg-primary text-white text-[10px] items-center justify-center rounded-full">1</span> Shipping Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First Name" className="col-span-1 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="Last Name" className="col-span-1 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="Email Address" className="col-span-2 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="Phone" className="col-span-2 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="Shipping Address" className="col-span-2 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="City" className="col-span-1 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
                <input placeholder="Country" className="col-span-1 p-4 border border-black/10 text-sm focus:outline-none focus:border-accent" />
              </div>
              <button onClick={() => setStep(2)} className="w-full bg-primary text-white py-5 font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors">
                Continue to Shipping
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <h2 className="text-xl font-bold flex items-center gap-3 italic font-serif"> <span className="not-italic inline-flex w-6 h-6 bg-primary text-white text-[10px] items-center justify-center rounded-full">2</span> Delivery Method</h2>
              <div className="space-y-4">
                <div className="p-4 border border-accent bg-accent/5 flex justify-between items-center cursor-pointer">
                  <div className="flex items-center gap-4">
                    <Truck className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest">Standard Delivery</p>
                      <p className="text-xs text-primary/60">3-5 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold">{shipping === 0 ? "FREE" : formatPrice(25)}</span>
                </div>
                <div className="p-4 border border-black/10 flex justify-between items-center cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-4">
                    <Truck className="w-5 h-5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest">Express Priority</p>
                      <p className="text-xs text-primary/60">1-2 business days</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold">$45.00</span>
                </div>
              </div>
              <button onClick={() => setStep(3)} className="w-full bg-primary text-white py-5 font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors">
                Continue to Payment
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <h2 className="text-xl font-bold flex items-center gap-3 italic font-serif"> <span className="not-italic inline-flex w-6 h-6 bg-primary text-white text-[10px] items-center justify-center rounded-full">3</span> Payment Info</h2>
              <div className="space-y-4">
                <div className="p-6 border border-black/10 space-y-6">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-xs font-bold uppercase tracking-widest">Credit / Debit Card</p>
                    <div className="flex gap-2">
                      <CreditCard className="w-4 h-4" />
                      <Wallet className="w-4 h-4 opacity-30" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <input placeholder="Card Number" className="w-full p-4 border-b border-black/10 text-sm focus:outline-none focus:border-accent bg-transparent" />
                    <div className="grid grid-cols-2 gap-4">
                      <input placeholder="MM / YY" className="p-4 border-b border-black/10 text-sm focus:outline-none focus:border-accent bg-transparent" />
                      <input placeholder="CVC" className="p-4 border-b border-black/10 text-sm focus:outline-none focus:border-accent bg-transparent" />
                    </div>
                  </div>
                </div>
                <div className="p-4 border border-black/10 flex items-center gap-3 cursor-pointer opacity-50">
                  <div className="w-4 h-4 rounded-full border border-black/20" />
                  <span className="text-xs font-bold uppercase tracking-widest">PayPal / Wallet</span>
                </div>
              </div>
              <div className="bg-black/5 p-4 rounded-sm flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                <p className="text-[10px] text-primary/60 leading-relaxed uppercase tracking-wider font-medium">Your payment is secured by industry-leading encryption. We do not store your full card details.</p>
              </div>
              <button 
                onClick={handleOrder}
                className="w-full bg-accent text-white py-5 font-bold text-xs uppercase tracking-widest hover:bg-black transition-colors"
              >
                Complete Purchase — {formatPrice(total)}
              </button>
            </motion.div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="bg-[#F9F9F9] p-10 h-fit space-y-8 border border-black/5">
          <h2 className="text-xl font-serif font-bold">Your Order</h2>
          <div className="space-y-6 max-h-[400px] overflow-y-auto no-scrollbar pr-2">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-16 h-20 bg-white flex-shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div>
                    <h4 className="text-sm font-bold">{item.name}</h4>
                    <p className="text-[10px] text-primary/40 uppercase tracking-widest">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">{formatPrice((item.salePrice || item.price) * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="space-y-4 pt-8 border-t border-black/5">
            <div className="flex justify-between text-sm">
              <span className="text-primary/60">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-primary/60">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-lg font-serif font-bold pt-4">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

