import { Product, Category } from "./types";

export const CATEGORIES: Category[] = ["Footwear", "Equipment", "Apparel", "Recovery"];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Apex Carbon Running Shoes",
    brand: "Vortex",
    description: "Pro-level running shoes with energy-returning carbon plate technology and breathable mesh upper. Designed for elite speed and long-distance comfort.",
    price: 180,
    category: "Footwear",
    image: "https://picsum.photos/seed/running-shoes/800/1000",
    gallery: [
      "https://picsum.photos/seed/running-shoes/800/1000",
      "https://picsum.photos/seed/sneaker-detail/800/1000"
    ],
    rating: 4.9,
    reviewsCount: 342,
    isTrending: true,
    variants: [
      { name: "Size", options: ["8", "9", "10", "11", "12"] },
      { name: "Color", options: ["Neon Lime", "Stealth Black", "Sonic White"] }
    ]
  },
  {
    id: "2",
    name: "Titan Grip Kettlebell Set",
    brand: "Apex",
    description: "Military-grade cast iron kettlebells with an ergonomic powder-coated grip. Color-coded for easy weight identification during intense metabolic conditioning.",
    price: 125,
    category: "Equipment",
    image: "https://picsum.photos/seed/kettlebell/800/1000",
    gallery: [
      "https://picsum.photos/seed/kettlebell/800/1000",
      "https://picsum.photos/seed/gym-equipment/800/1000"
    ],
    rating: 4.8,
    reviewsCount: 156,
    isBestSeller: true,
    variants: [
      { name: "Weight", options: ["12kg", "16kg", "20kg", "24kg"] }
    ]
  },
  {
    id: "3",
    name: "Vortex Compression Shorts",
    brand: "Vortex",
    description: "High-density compression fabric that reduces muscle vibration and increases blood flow. Features sweat-wicking multi-stretch technology and a hidden key pocket.",
    price: 55,
    category: "Apparel",
    image: "https://picsum.photos/seed/compression-shorts/800/1000",
    gallery: [
      "https://picsum.photos/seed/compression-shorts/800/1000",
      "https://picsum.photos/seed/fitness-wear/800/1000"
    ],
    rating: 4.7,
    reviewsCount: 89,
    onSale: true,
    salePrice: 45,
    variants: [
      { name: "Size", options: ["S", "M", "L", "XL"] },
      { name: "Color", options: ["Titanium Gray", "Deep Navy"] }
    ]
  },
  {
    id: "4",
    name: "Zenith Percussion Massager",
    brand: "Zenith",
    description: "Professional-grade percussion therapy device with 5 speed settings and 4 interchangeable attachments. Silent-motor technology for targeted deep tissue recovery.",
    price: 299,
    category: "Recovery",
    image: "https://picsum.photos/seed/massage-gun/800/1000",
    gallery: [
      "https://picsum.photos/seed/massage-gun/800/1000",
      "https://picsum.photos/seed/physio-recovery/800/1000"
    ],
    rating: 4.9,
    reviewsCount: 210,
    isTrending: true,
    variants: []
  },
  {
    id: "5",
    name: "Precision Smart Stopwatch",
    brand: "Titan",
    description: "OLED display stopwatch with 100-lap memory and heart-rate sync capabilities. Water-resistant up to 50m with a rugged shockproof casing.",
    price: 85,
    category: "Equipment",
    image: "https://picsum.photos/seed/smart-stopwatch/800/1000",
    gallery: [
      "https://picsum.photos/seed/smart-stopwatch/800/1000",
      "https://picsum.photos/seed/trainer-watch/800/1000"
    ],
    rating: 4.5,
    reviewsCount: 67,
    variants: []
  },
  {
    id: "6",
    name: "Summit All-Terrain Boots",
    brand: "Apex",
    description: "Waterproof Vibram-soled hiking boots with reinforced toe caps and ankle support. Built for the most demanding trails and extreme weather conditions.",
    price: 210,
    category: "Footwear",
    image: "https://picsum.photos/seed/hiking-boots/800/1000",
    gallery: [
      "https://picsum.photos/seed/hiking-boots/800/1000",
      "https://picsum.photos/seed/trail-shoes/800/1000"
    ],
    rating: 4.8,
    reviewsCount: 112,
    isBestSeller: true,
    variants: [
      { name: "Size", options: ["8", "9", "10", "11", "12"] }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: "1",
    user: "Elena Sterling",
    rating: 5,
    comment: "The visual aesthetic of Aura Luxe is exactly what I've been looking for. The products are high quality and the delivery was prompt.",
    date: "March 12, 2026"
  },
  {
    id: "2",
    user: "Marcus Vane",
    rating: 5,
    comment: "Incredibly smooth shopping experience. The mobile app feels native and fast. Highly recommended!",
    date: "April 05, 2026"
  }
];
