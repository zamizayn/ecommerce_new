import React from "react";
import { ArrowRight, Star, Clock } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { PRODUCTS, TESTIMONIALS } from "../data";
import ProductCard from "../components/ui/ProductCard";
import { useAppContext } from "../context/AppContext";

export default function Home() {
  const navigate = useNavigate();
  const { setSearchQuery } = useAppContext();
  const trending = PRODUCTS.filter(p => p.isTrending);

  const handleBrandClick = (brandName: string) => {
    setSearchQuery(brandName);
    navigate("/shop");
  };

  return (

    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-60">
          <img 
            src="https://picsum.photos/seed/sports-action/1920/1080?blur=1" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl space-y-8"
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Performance Collection 2026</span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[0.9] tracking-tighter">
              Peak <br /> Performance
            </h1>
            <p className="text-lg text-white/70 font-light leading-relaxed max-w-md">
              Engineered for the elite. Discover our high-performance sports utilities designed to push your limits.
            </p>
            <button 
              onClick={() => navigate("/shop")}
              className="group flex items-center space-x-4 bg-white text-primary px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-300"
            >
              <span>Explore Gear</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Marquee Badge Section */}
      <section className="bg-accent/5 border-y border-accent/10 py-6 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center space-x-12 px-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent flex items-center gap-2">
                <Star className="w-3 h-3 fill-current" /> High Performance
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent flex items-center gap-2">
                <Star className="w-3 h-3 fill-current" /> Professional Grade
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent flex items-center gap-2">
                <Star className="w-3 h-3 fill-current" /> Endurance Engineered
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[500px]">
          <div className="md:col-span-2 relative group overflow-hidden cursor-pointer" onClick={() => navigate("/shop")}>
            <img src="https://picsum.photos/seed/pro-footwear/1200/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Footwear" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-white font-serif text-3xl">Footwear</h3>
              <p className="text-white/70 text-sm mt-2">Elite speed & control</p>
            </div>
          </div>
          <div className="relative group overflow-hidden cursor-pointer" onClick={() => navigate("/shop")}>
             <img src="https://picsum.photos/seed/training-equipment/600/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Equipment" referrerPolicy="no-referrer" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white font-serif text-xl">Equipment</h3>
            </div>
          </div>
          <div className="relative group overflow-hidden cursor-pointer" onClick={() => navigate("/shop")}>
             <img src="https://picsum.photos/seed/recovery-tools/600/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Recovery" referrerPolicy="no-referrer" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-white font-serif text-xl">Recovery</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Carousel (simplified grid) */}
      <section className="max-w-7xl mx-auto px-4 space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Most Wanted</span>
            <h2 className="text-4xl font-serif font-bold">Trending Now</h2>
          </div>
          <button 
            onClick={() => navigate("/shop")}
            className="text-xs font-bold uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-accent hover:text-accent transition-colors"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {trending.slice(0, 4).map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>
      </section>

      {/* Shop by Brand / Artisan Collaborations */}
      <section className="bg-white py-24 border-y border-black/5">
        <div className="max-w-7xl mx-auto px-4 space-y-16">
          <div className="flex flex-col items-center text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent">Our Partners</span>
            <h2 className="text-4xl font-serif font-bold">Shop by Brand</h2>
            <p className="text-primary/60 font-light max-w-lg">Discover curated collections from independent designers and heritage workshops across the globe.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { name: "Apex", desc: "Specializing in high-impact gear and heavy-duty weights for professional strength training.", img: "https://picsum.photos/seed/weight-lifting/400/400" },
              { name: "Vortex", desc: "The future of aerodynamic footwear and high-compression technical apparel.", img: "https://picsum.photos/seed/athlete-speed/400/400" },
              { name: "Zenith", desc: "Scientific approach to athlete recovery using advanced percussion and heat therapy tools.", img: "https://picsum.photos/seed/physiotherapy/400/400" },
              { name: "Titan", desc: "Rugged, outdoor-ready equipment built to withstand extreme environments and conditions.", img: "https://picsum.photos/seed/outdoor-gear/400/400" }
            ].map((brand, i) => (
              <motion.div 
                key={brand.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleBrandClick(brand.name)}
                className="group cursor-pointer space-y-8 flex flex-col items-center"
              >
                <div className="aspect-square w-full max-w-[200px] rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 p-12 border border-black/5 group-hover:border-accent/40 bg-gray-50 flex items-center justify-center relative">
                   <img src={brand.img} className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" alt={brand.name} referrerPolicy="no-referrer" />
                   <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center space-y-3">
                  <h4 className="text-xl font-serif font-bold tracking-tight">{brand.name}</h4>
                  <p className="text-xs leading-relaxed text-primary/50 font-light px-4">{brand.desc}</p>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-accent border-b border-accent/0 group-hover:border-accent/100 transition-all py-1 mt-2">Explore Brand</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Countdown Deal */}
      <section className="bg-primary py-24 text-white overflow-hidden relative">
        <div className="absolute -right-20 top-0 text-[15rem] font-serif font-bold leading-none opacity-5 select-none">
          LIMITED
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 items-center gap-16 relative z-10">
          <div className="space-y-8">
            <span className="text-accent text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Clock className="w-4 h-4" /> Limited Time Deal
            </span>
            <h2 className="text-5xl font-serif font-bold">Summer Solstice <br /> Premium Box</h2>
            <p className="text-white/60 font-light max-w-md">
              A curated selection of our highest rated accessories. Valued at $500, available for a limited time at $299.
            </p>
            <div className="flex space-x-8">
              <div>
                <span className="text-4xl font-serif font-bold">12</span>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Hours</p>
              </div>
              <div>
                <span className="text-4xl font-serif font-bold">34</span>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Minutes</p>
              </div>
              <div>
                <span className="text-4xl font-serif font-bold">59</span>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Seconds</p>
              </div>
            </div>
            <button className="bg-accent px-10 py-4 text-primary font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors">
              Claim Offer
            </button>
          </div>
          <div className="aspect-square bg-white/5 p-8 rounded-full border border-white/10 flex items-center justify-center">
            <img 
              src="https://picsum.photos/seed/tech-gadget/600/600" 
              className="w-2/3 h-2/3 object-contain drop-shadow-2xl translate-y-[-20px] animate-pulse" 
              alt="Special Product"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[4/5] rounded-sm overflow-hidden"
            >
              <img 
                src="https://picsum.photos/seed/artisan-workshop/800/1000" 
                className="w-full h-full object-cover" 
                alt="Craftsmanship"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
            <div className="space-y-10">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs font-bold uppercase tracking-[0.3em] text-accent"
              >
                Our Essence
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-5xl md:text-6xl font-serif font-bold leading-tight"
              >
                Crafted for those <br /> who value <span className="italic">silence</span>.
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-6 text-primary/60 font-light leading-relaxed text-lg"
              >
                <p>Aura Luxe isn't just about what you wear; it's about how you perceive the world. We believe that true luxury shouldn't shout—it should whisper.</p>
                <p>Our commitment to minimalist design flows from our Londres studio directly to your doorstep. We source only the finest sustainable materials, ensuring each piece lasts a lifetime of stories.</p>
              </motion.div>
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="px-8 py-4 border border-primary text-primary text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-primary hover:text-white transition-all"
              >
                Read Our Story
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Behind The Scenes / The Process */}
      <section className="bg-gray-50 py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="order-2 lg:order-1 space-y-12">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">Studio Visit</span>
                <h2 className="text-5xl font-serif font-bold">The Hands Behind <br /> The Silence</h2>
              </div>
              <div className="grid grid-cols-1 gap-12">
                 {[
                   { title: "Sourcing", text: "We traverse the globe to find the most ethical producers of raw organic silk and recycled glass." },
                   { title: "Design", text: "Every prototype goes through 20 iterations in our Londres studio to ensure spatial harmony." },
                   { title: "Craft", text: "Our partner artisans spend up to 40 hours perfecting a single piece from our Limited series." }
                 ].map((item, i) => (
                   <motion.div 
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-8 group"
                   >
                      <span className="text-4xl font-serif italic text-accent opacity-30 group-hover:opacity-100 transition-opacity">0{i+1}</span>
                      <div className="space-y-2">
                        <h4 className="font-bold uppercase tracking-widest text-xs">{item.title}</h4>
                        <p className="text-primary/60 font-light text-sm leading-relaxed">{item.text}</p>
                      </div>
                   </motion.div>
                 ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4 h-[600px]">
              <div className="space-y-4 translate-y-[-20px]">
                <img src="https://picsum.photos/seed/product-design1/600/800" className="w-full h-2/3 object-cover rounded-sm" alt="Process 1" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/product-design2/600/400" className="w-full h-1/3 object-cover rounded-sm" alt="Process 2" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-4 translate-y-[20px]">
                <img src="https://picsum.photos/seed/product-design3/600/400" className="w-full h-1/3 object-cover rounded-sm" alt="Process 3" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/product-design4/600/800" className="w-full h-2/3 object-cover rounded-sm" alt="Process 4" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24 space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">Curated Series</span>
          <h2 className="text-4xl font-serif font-bold">The Minimalist Edit</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-[700px]">
          <div className="md:col-span-4 bg-gray-100 relative group overflow-hidden">
            <img src="https://picsum.photos/seed/editorial-fashion1/600/1000" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Series 1" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white border border-white px-6 py-2 text-xs uppercase tracking-widest font-bold">View Selection</span>
            </div>
          </div>
          <div className="md:col-span-8 bg-gray-200 relative group overflow-hidden">
            <img src="https://picsum.photos/seed/editorial-interior/1200/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Series 2" referrerPolicy="no-referrer" />
            <div className="absolute bottom-10 left-10 text-white">
               <h3 className="text-4xl font-serif font-bold mb-4">Architectural Form</h3>
               <button className="text-xs uppercase tracking-widest bg-white text-primary px-8 py-3 font-bold hover:bg-accent hover:text-white transition-colors">Shop Collection</button>
            </div>
          </div>
          <div className="md:col-span-7 bg-gray-300 relative group overflow-hidden">
            <img src="https://picsum.photos/seed/editorial-object/800/600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Series 3" referrerPolicy="no-referrer" />
          </div>
          <div className="md:col-span-5 bg-[#D4CFC6] flex flex-col justify-center p-12 text-primary space-y-6 italic">
            <p className="text-2xl font-serif leading-relaxed">"Simplicity is the ultimate sophistication. Finding beauty in the unadorned."</p>
            <span className="text-xs uppercase tracking-widest font-bold not-italic">— Leon Vane, Creative Director</span>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="bg-black text-white py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/10 border border-white/10">
          <div className="p-16 hover:bg-white/5 transition-colors space-y-8 cursor-pointer group">
            <span className="text-[10px] uppercase tracking-widest text-accent">01</span>
            <h3 className="text-3xl font-serif">The Core Line</h3>
            <p className="text-white/40 text-sm font-light">Timeless essentials that form the foundation of any capsule wardrobe.</p>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform text-accent" />
          </div>
          <div className="p-16 hover:bg-white/5 transition-colors space-y-8 cursor-pointer group">
            <span className="text-[10px] uppercase tracking-widest text-accent">02</span>
            <h3 className="text-3xl font-serif">Limited Releases</h3>
            <p className="text-white/40 text-sm font-light">Collaborative pieces with independent artisans, released once a year.</p>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform text-accent" />
          </div>
          <div className="p-16 hover:bg-white/5 transition-colors space-y-8 cursor-pointer group">
            <span className="text-[10px] uppercase tracking-widest text-accent">03</span>
            <h3 className="text-3xl font-serif">Aura Bespoke</h3>
            <p className="text-white/40 text-sm font-light">Custom-tailored experience for unique measurement requirements.</p>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-3 transition-transform text-accent" />
          </div>
        </div>
      </section>

      {/* Social / Instagram */}
      <section className="max-w-7xl mx-auto px-4 py-24 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-serif font-bold tracking-tight">Follow Our Journey</h2>
            <p className="text-primary/40 text-sm mt-2">Tag <span className="text-accent underline">#AuraLuxe</span> to be featured in our monthly gallery.</p>
          </div>
          <button className="bg-primary text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-accent transition-colors">@aura_luxe</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
           {[
             "https://picsum.photos/seed/customer-fashion1/400/400",
             "https://picsum.photos/seed/customer-fashion2/400/400",
             "https://picsum.photos/seed/customer-fashion3/400/400",
             "https://picsum.photos/seed/customer-fashion4/400/400",
             "https://picsum.photos/seed/customer-fashion5/400/400",
             "https://picsum.photos/seed/customer-fashion6/400/400"
           ].map((img, i) => (
             <motion.div 
               key={i} 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="aspect-square relative group overflow-hidden bg-gray-100"
             >
                <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 cursor-pointer" alt={`IG ${i}`} referrerPolicy="no-referrer" />
             </motion.div>
           ))}
        </div>
      </section>

      {/* Customer Stories Section */}
      <section className="max-w-7xl mx-auto px-4 py-32 space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Real Lives</span>
            <h2 className="text-5xl font-serif font-bold">Living with Aura</h2>
            <p className="text-primary/60 font-light text-lg">Our customers aren't just buyers; they are curators of their own space. Discover how they 스타일 our pieces in their daily lives.</p>
          </div>
          <button className="text-xs font-bold uppercase tracking-widest border border-primary px-8 py-4 hover:bg-primary hover:text-white transition-all">Read More Stories</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { id: 1, name: "David Miller", location: "Boulder, CO", title: "Peak Season Prep", quote: "The Apex Summit boots handled the rocky terrain with zero hotspots. Incredible support.", img: "https://picsum.photos/seed/hiker-man/600/800" },
            { id: 2, name: "Jessica Hunt", location: "Austin, TX", title: "Marathon Recovery", quote: "The Zenith massager is a game changer for post-long run recovery. My legs feel fresh every day.", img: "https://picsum.photos/seed/athlete-woman/600/800" },
            { id: 3, name: "Sam Richardson", location: "London, UK", title: "Urban Sprints", quote: "Sleek, fast, and surprisingly breathable. The Vortex shorts are now my go-to for speed work.", img: "https://picsum.photos/seed/sprinter/600/800" }
          ].map((story, i) => (
            <motion.div 
              key={story.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden mb-8 relative">
                <img src={story.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={story.name} referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6">
                  <span className="bg-white px-3 py-1 text-[10px] uppercase font-bold tracking-widest shadow-sm">{story.location}</span>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold group-hover:text-accent transition-colors">{story.title}</h3>
                <p className="text-primary/60 italic font-serif leading-relaxed">"{story.quote}"</p>
                <div className="pt-4 flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/10" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">{story.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Logos / Partners */}
      <section className="py-24 border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4">
           <p className="text-[10px] text-center uppercase tracking-[0.5em] text-primary/20 mb-12">As Featured In</p>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:opacity-100 transition-all">
             <span className="font-serif text-2xl font-bold tracking-tighter">VOGUE</span>
             <span className="font-serif text-2xl font-bold tracking-tighter">GQ</span>
             <span className="font-serif text-2xl font-bold tracking-tighter">ELLE</span>
             <span className="font-serif text-2xl font-bold tracking-tighter">BAZAAR</span>
             <span className="font-serif text-2xl font-bold tracking-tighter">WIRED</span>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 bg-[#F2F2F2] py-24 rounded-sm">
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accent">Voices</span>
          <h2 className="text-4xl font-serif font-bold">What they say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {TESTIMONIALS.map(t => (
            <div key={t.id} className="space-y-6">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="italic text-lg font-serif">"{t.comment}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {t.user[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold">{t.user}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-primary/40">{t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
