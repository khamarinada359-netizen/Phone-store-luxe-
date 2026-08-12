import React from 'react';
import { Phone, Currency } from '../types';
import { Star, PhoneCall, Eye, ShoppingBag, Sparkles, Scale } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

interface ProductCardProps {
  phone: Phone;
  currency: Currency;
  onQuickView: (phone: Phone) => void;
  onBuyNow: (phone: Phone) => void;
  onCompareToggle: (phone: Phone) => void;
  isCompared: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  phone,
  currency,
  onQuickView,
  onBuyNow,
  onCompareToggle,
  isCompared
}) => {
  const convertedPrice = Math.round(phone.price * currency.rate);
  const convertedOrigPrice = phone.originalPrice ? Math.round(phone.originalPrice * currency.rate) : null;

  return (
    <div className="bg-[#0f0d08]/90 border border-[#D4AF37]/25 hover:border-[#D4AF37]/75 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/15 transition-all duration-300 flex flex-col group relative">
      {/* Compare Checkbox Header */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-[#050505]/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#D4AF37]/35">
        <input
          type="checkbox"
          id={`compare-${phone.id}`}
          checked={isCompared}
          onChange={() => onCompareToggle(phone)}
          className="rounded border-[#D4AF37] text-[#D4AF37] focus:ring-[#D4AF37] cursor-pointer accent-[#D4AF37]"
        />
        <label htmlFor={`compare-${phone.id}`} className="text-[10px] font-medium text-zinc-300 cursor-pointer flex items-center gap-1">
          <Scale className="w-3 h-3 text-[#D4AF37]" /> Compare
        </label>
      </div>

      {/* Badge Tag */}
      {phone.badgeText && (
        <div className="absolute top-3 left-3 z-20 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          <span>{phone.badgeText}</span>
        </div>
      )}

      {/* Product Image Container */}
      <div
        onClick={() => onQuickView(phone)}
        className="relative bg-[#050505] p-6 flex items-center justify-center cursor-pointer overflow-hidden h-64 border-b border-[#D4AF37]/15"
      >
        <img
          src={phone.image}
          alt={phone.name}
          referrerPolicy="no-referrer"
          className="max-h-52 w-auto object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-[0_15px_15px_rgba(0,0,0,0.9)]"
        />

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-[#050505]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(phone);
            }}
            className="bg-[#12100a] border border-[#D4AF37] text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#050505] text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-xl transition transform hover:scale-105"
          >
            <Eye className="w-4 h-4" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Brand & Ratings */}
          <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
            <span className="font-mono text-[#D4AF37] font-semibold tracking-widest uppercase text-[10px]">
              {phone.brand}
            </span>
            <div className="flex items-center gap-1 text-[#D4AF37]">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
              <span className="font-bold text-zinc-200">{phone.rating.toFixed(1)}</span>
              <span className="text-zinc-500 text-[10px]">({phone.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => onQuickView(phone)}
            className="text-lg font-extrabold font-cinzel text-zinc-100 group-hover:text-[#F3E5AB] transition cursor-pointer line-clamp-1"
          >
            {phone.name}
          </h3>

          <p className="text-xs text-zinc-400 mt-1 line-clamp-1 font-light">
            {phone.subtitle}
          </p>

          {/* Specs Highlights */}
          <div className="grid grid-cols-3 gap-1.5 mt-3 text-[10px] text-zinc-300 font-mono">
            <div className="bg-[#050505] border border-[#D4AF37]/20 px-2 py-1 rounded text-center truncate">
              {phone.specs.ram}
            </div>
            <div className="bg-[#050505] border border-[#D4AF37]/20 px-2 py-1 rounded text-center truncate">
              {phone.specs.storage}
            </div>
            <div className="bg-[#050505] border border-[#D4AF37]/20 px-2 py-1 rounded text-center truncate">
              {phone.specs.camera.split(' ')[0]} MP
            </div>
          </div>
        </div>

        {/* Color Swatches */}
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-zinc-500 text-[10px]">Available Finishes:</span>
          <div className="flex items-center gap-1.5">
            {phone.colors.map((c, idx) => (
              <span
                key={idx}
                className="w-3.5 h-3.5 rounded-full border border-[#D4AF37]/40 shadow-inner"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-3 border-t border-[#D4AF37]/20 space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold font-cinzel gold-text-bright">
                {currency.symbol}{convertedPrice.toLocaleString()}
              </span>
              {convertedOrigPrice && (
                <span className="text-xs text-zinc-500 line-through">
                  {currency.symbol}{convertedOrigPrice.toLocaleString()}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
              In Stock
            </span>
          </div>

          {/* Buy Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onBuyNow(phone)}
              className="bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-wider py-2.5 rounded-xl transition shadow-md shadow-[#D4AF37]/15 flex items-center justify-center gap-1 cursor-pointer font-cinzel"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Buy Now</span>
            </button>

            <a
              href={`${STORE_WHATSAPP_LINK}?text=${encodeURIComponent(phone.whatsappMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-950/90 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 text-xs font-semibold py-2.5 rounded-xl transition flex items-center justify-center gap-1.5"
              title="Order on WhatsApp"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
