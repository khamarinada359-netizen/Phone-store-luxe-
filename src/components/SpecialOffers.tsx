import React, { useState, useEffect } from 'react';
import { Phone, Currency } from '../types';
import { Flame, Clock, Sparkles, PhoneCall, ArrowRight, Tag } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

interface SpecialOffersProps {
  specialPhones: Phone[];
  currency: Currency;
  onQuickView: (phone: Phone) => void;
  onBuyNow: (phone: Phone) => void;
}

export const SpecialOffers: React.FC<SpecialOffersProps> = ({
  specialPhones,
  currency,
  onQuickView,
  onBuyNow
}) => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 32,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!specialPhones.length) return null;

  return (
    <section className="py-16 bg-[#050505] border-b border-[#D4AF37]/25 relative overflow-hidden">
      {/* Decorative Shimmer Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Countdown */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-[#D4AF37]/20 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-mono mb-2">
              <Flame className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37] animate-bounce" />
              <span>Limited Time VIP Flash Sale</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-cinzel text-zinc-100">
              Exclusive <span className="gold-text-gradient">Special Offers</span>
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Save up to $500 on flagship luxury devices. Includes complimentary gold engraving & priority courier.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="bg-[#0f0d08] border border-[#D4AF37]/40 rounded-2xl p-3.5 shadow-xl flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <span className="text-xs text-zinc-400 font-mono uppercase">Offer Ends In:</span>
            <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-[#F3E5AB]">
              <span className="bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2 py-1 rounded">
                {String(timeLeft.hours).padStart(2, '0')}h
              </span>
              <span>:</span>
              <span className="bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2 py-1 rounded">
                {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
              <span>:</span>
              <span className="bg-[#D4AF37]/15 border border-[#D4AF37]/30 px-2 py-1 rounded text-[#FFF099]">
                {String(timeLeft.seconds).padStart(2, '0')}s
              </span>
            </div>
          </div>
        </div>

        {/* Special Offer Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {specialPhones.map((phone) => {
            const price = Math.round(phone.price * currency.rate);
            const origPrice = phone.originalPrice ? Math.round(phone.originalPrice * currency.rate) : null;
            const savings = origPrice ? origPrice - price : 0;

            return (
              <div
                key={phone.id}
                className="bg-[#0f0d08]/90 border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl hover:border-[#D4AF37]/65 transition duration-300 flex flex-col sm:flex-row group relative"
              >
                {/* Discount Tag */}
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-xs px-3 py-1 rounded-full shadow-lg flex items-center gap-1 font-cinzel">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Save {currency.symbol}{savings.toLocaleString()}</span>
                </div>

                {/* Phone Image Container */}
                <div className="sm:w-1/2 relative bg-[#050505] p-6 flex items-center justify-center overflow-hidden">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-56 sm:h-64 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Content */}
                <div className="sm:w-1/2 p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] text-[#D4AF37] font-mono tracking-widest uppercase font-semibold">
                      {phone.brand}
                    </span>
                    <h3 className="text-xl font-bold font-cinzel text-zinc-100 group-hover:text-[#F3E5AB] transition">
                      {phone.name}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                      {phone.subtitle}
                    </p>

                    {/* Key Spec Badges */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      <span className="text-[11px] bg-[#12100a] text-[#F3E5AB] px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                        {phone.specs.camera.split('+')[0]}
                      </span>
                      <span className="text-[11px] bg-[#12100a] text-[#F3E5AB] px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                        {phone.specs.storage}
                      </span>
                      <span className="text-[11px] bg-[#12100a] text-[#F3E5AB] px-2.5 py-1 rounded-md border border-[#D4AF37]/20">
                        {phone.specs.material.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-3 border-t border-[#D4AF37]/20 space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold font-cinzel gold-text-bright">
                        {currency.symbol}{price.toLocaleString()}
                      </span>
                      {origPrice && (
                        <span className="text-sm text-zinc-500 line-through">
                          {currency.symbol}{origPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onBuyNow(phone)}
                        className="bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-wider py-2.5 rounded-lg shadow transition flex items-center justify-center gap-1 cursor-pointer font-cinzel"
                      >
                        <span>Buy Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={`${STORE_WHATSAPP_LINK}?text=${encodeURIComponent(phone.whatsappMessage)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 text-xs font-semibold py-2.5 rounded-lg transition flex items-center justify-center gap-1"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
