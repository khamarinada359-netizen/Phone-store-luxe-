import { Phone, Review } from '../types';

import heroPhoneImg from '../assets/images/hero_smartphone_1786561204246.jpg';
import flagshipGoldImg from '../assets/images/flagship_gold_phone_1786561214008.jpg';
import foldableGoldImg from '../assets/images/foldable_gold_phone_1786561225405.jpg';
import titaniumBlackImg from '../assets/images/titanium_black_phone_1786561234584.jpg';

export const STORE_PHONE_NUMBER = "+12345678901"; // Target WhatsApp number
export const STORE_WHATSAPP_LINK = "https://wa.me/12345678901";

export const PHONES_DATA: Phone[] = [
  {
    id: "aureus-pro-24k",
    name: "Aureus Sovereign 24K Gold Edition",
    brand: "AUREUS EXCLUSIVE",
    subtitle: "24-Karat Gold Plated Titanium Flagship",
    category: ["flagship", "special_offer", "latest"],
    price: 3499,
    originalPrice: 4200,
    rating: 5.0,
    reviewsCount: 48,
    isNew: true,
    isSpecialOffer: true,
    is24kGoldEdition: true,
    badgeText: "24K Gold Limited (01/50)",
    image: heroPhoneImg,
    secondaryImages: [
      heroPhoneImg,
      flagshipGoldImg,
      titaniumBlackImg
    ],
    specs: {
      ram: "16 GB LPDDR5X",
      storage: "1 TB UFS 4.0",
      camera: "200 MP Primary + 50 MP Ultra-Wide + 50 MP 10x Periscope",
      battery: "5,400 mAh Dual-Cell Silicon",
      processor: "Snapdragon 8 Gen 4 (3nm Custom Gold Edition)",
      display: "6.82\" Dynamic AMOLED 2X, 120Hz, 3200 nits peak",
      material: "24K Electroplated Gold over Grade 5 Titanium Chassis",
      charging: "120W Ultra-Fast Wired + 50W Wireless Charging",
      waterResistance: "IP68 Dust & Water Resistant",
      weight: "228g"
    },
    colors: [
      { name: "24K Royal Gold", hex: "#D4AF37", code: "gold" },
      { name: "Obsidian Gold Rim", hex: "#1A1813", code: "obsidian" },
      { name: "Rose Gold Crown", hex: "#B76E79", code: "rosegold" }
    ],
    storageOptions: [
      { size: "512 GB", price: 3199 },
      { size: "1 TB", price: 3499 }
    ],
    description: "Handcrafted by master goldsmiths, the Aureus Sovereign is the pinnacle of mobility and luxury. Featuring authentic 24-karat gold electroplating over aerospace-grade titanium, custom laser engraved individual serial numbering, and top-tier silicon performance.",
    whatsappMessage: "Hello Aureus Concierge, I wish to purchase the *Aureus Sovereign 24K Gold Edition* ($3,499). Please confirm stock and delivery timeline."
  },
  {
    id: "aureus-fold-v2",
    name: "Aureus Apex Fold 24K",
    brand: "AUREUS EXCLUSIVE",
    subtitle: "Ultra-Slim Gold Hinge Foldable Cinema Phone",
    category: ["foldable", "latest", "flagship"],
    price: 2899,
    originalPrice: 3299,
    rating: 4.9,
    reviewsCount: 36,
    isNew: true,
    badgeText: "Ultra Foldable",
    image: foldableGoldImg,
    secondaryImages: [
      foldableGoldImg,
      flagshipGoldImg
    ],
    specs: {
      ram: "16 GB",
      storage: "512 GB",
      camera: "108 MP Triple Hasselblad Tuned Optics",
      battery: "5,000 mAh Dual Battery",
      processor: "Snapdragon 8 Gen 4",
      display: "8.0\" Inner Foldable AMOLED + 6.5\" Cover Screen",
      material: "24K Gold Plated Armor Hinge & Matte Black Glass Back",
      charging: "80W Wired + 50W Wireless",
      waterResistance: "IPX8 Water Resistant",
      weight: "239g"
    },
    colors: [
      { name: "Obsidian & Gold", hex: "#121212", code: "blackgold" },
      { name: "Champagne Pearl", hex: "#F5E6C8", code: "champagne" }
    ],
    storageOptions: [
      { size: "512 GB", price: 2899 },
      { size: "1 TB", price: 3199 }
    ],
    description: "Revolutionary dual-screen foldability encapsulated in champagne gold architecture. Smooth liquid metal armor hinges with 24K gold accents ensure seamless folding and unmatched cinematic luxury.",
    whatsappMessage: "Hello Aureus Concierge, I am interested in ordering the *Aureus Apex Fold 24K* ($2,899)."
  },
  {
    id: "aureus-pro-titanium",
    name: "Aureus Pro Max Titanium Gold",
    brand: "AUREUS PRO",
    subtitle: "Obsidian Glass with Sculpted Gold Trim",
    category: ["bestseller", "flagship"],
    price: 1999,
    originalPrice: 2299,
    rating: 4.9,
    reviewsCount: 112,
    isBestSeller: true,
    badgeText: "Best Seller",
    image: titaniumBlackImg,
    secondaryImages: [
      titaniumBlackImg,
      heroPhoneImg
    ],
    specs: {
      ram: "12 GB",
      storage: "512 GB",
      camera: "108 MP Pro Quad-Cam + LiDAR Scanner",
      battery: "5,100 mAh",
      processor: "A18 Bionic Custom Titanium Chipset",
      display: "6.7\" Super Retina XDR ProMotion 120Hz",
      material: "Black Titanium Frame with Brushed Gold Edges",
      charging: "65W MagSafe Ultra",
      waterResistance: "IP68 (6m depth 30 mins)",
      weight: "215g"
    },
    colors: [
      { name: "Black Titanium Gold", hex: "#1C1B18", code: "titanium_gold" },
      { name: "Monolith Slate", hex: "#2C2C2E", code: "slate" }
    ],
    storageOptions: [
      { size: "256 GB", price: 1799 },
      { size: "512 GB", price: 1999 },
      { size: "1 TB", price: 2299 }
    ],
    description: "Engineered for elite executives and creators. Features precision-milled titanium, sapphire crystal lens covers, and gold chamfer accents that radiate quiet authority.",
    whatsappMessage: "Hello Aureus Concierge, I would like to order the *Aureus Pro Max Titanium Gold* ($1,999)."
  },
  {
    id: "aureus-champagne-glass",
    name: "Aureus Champagne Lumina 16 Pro",
    brand: "AUREUS CLASSIC",
    subtitle: "Frosted Silk Gold Back with Studio Camera",
    category: ["latest", "bestseller"],
    price: 1649,
    originalPrice: 1899,
    rating: 4.8,
    reviewsCount: 84,
    isNew: true,
    isBestSeller: true,
    badgeText: "Popular Choice",
    image: flagshipGoldImg,
    secondaryImages: [
      flagshipGoldImg,
      heroPhoneImg
    ],
    specs: {
      ram: "12 GB",
      storage: "256 GB",
      camera: "64 MP Studio Sensor + Periscope Zoom",
      battery: "4,900 mAh",
      processor: "Dimensity 9400 Gold Tuned",
      display: "6.7\" Curved AMOLED 144Hz",
      material: "Frosted Champagne Silk Glass & Gold Alloy Frame",
      charging: "100W HyperCharge",
      waterResistance: "IP68",
      weight: "198g"
    },
    colors: [
      { name: "Champagne Gold", hex: "#E6CA65", code: "champagne" },
      { name: "Midas Platinum", hex: "#E5E4E2", code: "platinum" }
    ],
    storageOptions: [
      { size: "256 GB", price: 1649 },
      { size: "512 GB", price: 1849 }
    ],
    description: "An elegant masterpiece adorned in silky champagne frosted glass. Captures lifelike color accuracy and night studio portraits with zero camera bump friction.",
    whatsappMessage: "Hello Aureus Concierge, please assist me with purchasing the *Aureus Champagne Lumina 16 Pro* ($1,649)."
  },
  {
    id: "aureus-special-phantom",
    name: "Aureus Phantom Monarch Limited",
    brand: "SPECIAL EDITION",
    subtitle: "Black Gold Damascus Patterned Back Plate",
    category: ["special_offer", "flagship"],
    price: 2499,
    originalPrice: 2999,
    rating: 5.0,
    reviewsCount: 29,
    isSpecialOffer: true,
    badgeText: "Save $500 Today",
    image: heroPhoneImg,
    secondaryImages: [
      heroPhoneImg,
      titaniumBlackImg
    ],
    specs: {
      ram: "16 GB",
      storage: "1 TB",
      camera: "200 MP Ultra Motion Cam",
      battery: "5,300 mAh",
      processor: "Snapdragon 8 Gen 4 Extreme Edition",
      display: "6.8\" Quad-Curved OLED",
      material: "Damascus Gold & Forged Carbon Fiber",
      charging: "120W Wired Fast Charge",
      waterResistance: "IP68",
      weight: "210g"
    },
    colors: [
      { name: "Damascus Gold Carbon", hex: "#2B261D", code: "damascus" },
      { name: "Midnight Onyx Gold", hex: "#0F0E0B", code: "onyx" }
    ],
    storageOptions: [
      { size: "1 TB", price: 2499 }
    ],
    description: "Forged carbon fiber intertwined with pure gold inlay creates a mesmerizing damascus wave pattern unique to every single device manufactured.",
    whatsappMessage: "Hello Aureus Concierge, I want to reserve the *Aureus Phantom Monarch Limited* ($2,499 special offer)."
  },
  {
    id: "aureus-slim-gold",
    name: "Aureus Velvet Gold Ultra",
    brand: "AUREUS ELEGANCE",
    subtitle: "World's Thinnest 6.8mm Luxury Smartphone",
    category: ["latest", "special_offer"],
    price: 1399,
    originalPrice: 1599,
    rating: 4.7,
    reviewsCount: 52,
    isSpecialOffer: true,
    badgeText: "Special Offer",
    image: flagshipGoldImg,
    secondaryImages: [
      flagshipGoldImg
    ],
    specs: {
      ram: "8 GB",
      storage: "256 GB",
      camera: "50 MP Dual OIS",
      battery: "4,600 mAh High Density",
      processor: "Snapdragon 8s Gen 3",
      display: "6.67\" Borderless OLED 120Hz",
      material: "Ultra-Light Gold Alloy & Curved Glass",
      charging: "67W Fast Charging",
      waterResistance: "IP67",
      weight: "168g"
    },
    colors: [
      { name: "Velvet Gold", hex: "#D4AF37", code: "velvet_gold" },
      { name: "Satin Black", hex: "#18181B", code: "satin_black" }
    ],
    storageOptions: [
      { size: "256 GB", price: 1399 },
      { size: "512 GB", price: 1549 }
    ],
    description: "Featherlight precision measuring just 6.8mm thin. Encased in satin velvet gold coating that repels fingerprints while maintaining effortless chic sophistication.",
    whatsappMessage: "Hello Aureus Concierge, I would like to purchase the *Aureus Velvet Gold Ultra* ($1,399)."
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: "r1",
    author: "Alexander V. Sterling",
    location: "Geneva, Switzerland",
    phoneModel: "Aureus Sovereign 24K Gold Edition",
    rating: 5,
    date: "2 days ago",
    comment: "The craftsmanship is astonishing. The weight of genuine 24k gold coupled with the smooth 120Hz display turns heads in every boardroom. Concierge delivery via encrypted courier took under 24 hours.",
    verifiedPurchase: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "r2",
    author: "Elena Rostova",
    location: "Dubai, UAE",
    phoneModel: "Aureus Apex Fold 24K",
    rating: 5,
    date: "1 week ago",
    comment: "Ordered directly through WhatsApp support. Their representative responded instantly and arranged personalized engraving on the gold hinge. Truly a 5-star luxury concierge experience.",
    verifiedPurchase: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "r3",
    author: "Marcus Vance",
    location: "London, UK",
    phoneModel: "Aureus Pro Max Titanium Gold",
    rating: 5,
    date: "2 weeks ago",
    comment: "The camera system rivals dedicated Hasselblad studio setups. Battery life lasts well over two days under heavy business use. Worth every single penny.",
    verifiedPurchase: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];

export const CURRENCIES = [
  { code: 'USD', symbol: '$', rate: 1.0 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.79 },
  { code: 'AED', symbol: 'AED ', rate: 3.67 }
] as const;
