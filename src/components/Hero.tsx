import React from 'react';
import { Phone, Currency } from '../types';
import { STORE_WHATSAPP_LINK } from '../data/phones';
import { Sparkles, PhoneCall, ArrowRight, Shield, Award, Truck, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  featuredPhone: Phone;
  currency: Currency;
  onQuickView: (phone: Phone) => void;
  onBuyNow: (phone: Phone) => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredPhone,
  currency,
  onQuickView,
  onBuyNow
}) => {
  const convertedPrice = Math.round(featuredPhone.price * currency.rate);

  return (
    <section className="relative overflow-hidden bg-[#050505] py-12 lg:py-20 border-b border-[#D4AF37]/25">
      {/* Background Golden Glow Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#AA771C]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline, Specs & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Tag Pill */}
            <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/35 rounded-full px-4 py-1.5 shadow-lg">
              <Sparkles className="w-4 h-4 text-[#F3E5AB] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs uppercase tracking-[0.2em] text-[#F3E5AB] font-bold font-mono">
                {featuredPhone.badgeText || "Flagship Smartphone Showcase"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight font-cinzel text-zinc-100 leading-tight">
              Pure Luxury Meets <br />
              <span className="gold-text-gradient">24K Gold Innovation</span>
            </h1>

            {/* Subtitle */}
            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Experience the pinnacle of mobile craftsmanship. The <strong className="text-[#F3E5AB] font-semibold">{featuredPhone.name}</strong> features solid 24K electroplated gold architecture, 200 MP ultra optics, and a custom Snapdragon 8 Gen 4 processor.
            </p>

            {/* Price & Badges Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <div className="bg-[#100e09]/90 border border-[#D4AF37]/45 rounded-2xl px-5 py-3 shadow-xl backdrop-blur-sm">
                <span className="text-xs text-zinc-400 uppercase tracking-widest block font-mono font-semibold">
                  Boutique Exclusive Price
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-3xl font-extrabold gold-text-bright font-cinzel">
                    {currency.symbol}{convertedPrice.toLocaleString()}
                  </span>
                  {featuredPhone.originalPrice && (
                    <span className="text-sm text-zinc-500 line-through">
                      {currency.symbol}{Math.round(featuredPhone.originalPrice * currency.rate).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              {/* Spec Highlights Pills */}
              <div className="grid grid-cols-2 gap-2 text-xs font-medium">
                <div className="bg-[#12100a] border border-[#D4AF37]/25 text-[#F3E5AB] px-3 py-2 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>200 MP Camera</span>
                </div>
                <div className="bg-[#12100a] border border-[#D4AF37]/25 text-[#F3E5AB] px-3 py-2 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>1 TB Storage</span>
                </div>
                <div className="bg-[#12100a] border border-[#D4AF37]/25 text-[#F3E5AB] px-3 py-2 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>24K Gold Frame</span>
                </div>
                <div className="bg-[#12100a] border border-[#D4AF37]/25 text-[#F3E5AB] px-3 py-2 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>VIP Concierge</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onBuyNow(featuredPhone)}
                className="w-full sm:w-auto bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-xl shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 transition duration-300 flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer font-cinzel"
              >
                <span>Order Now ({currency.symbol}{convertedPrice.toLocaleString()})</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`${STORE_WHATSAPP_LINK}?text=${encodeURIComponent(featuredPhone.whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 border border-emerald-500/40 font-semibold text-xs uppercase tracking-wider px-6 py-4 rounded-xl transition duration-300 flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Direct Order</span>
              </a>

              <button
                onClick={() => onQuickView(featuredPhone)}
                className="w-full sm:w-auto text-[#F3E5AB] hover:text-[#FFF099] text-xs uppercase tracking-widest font-semibold underline underline-offset-4 px-4 py-2 transition"
              >
                View Full Specs
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-[#D4AF37]/15 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Shield className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-zinc-400 font-medium">2-Yr Warranty</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Award className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-zinc-400 font-medium">24K Certificate</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <Truck className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-xs text-zinc-400 font-medium">Express Courier</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Smartphone Product Image Showcase */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative group w-full max-w-md">
              {/* Outer Golden Aura Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37]/30 via-[#F3E5AB]/20 to-[#AA771C]/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />

              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden bg-[#050505] border border-[#D4AF37]/50 p-3 gold-glow">
                <img
                  src={featuredPhone.image}
                  alt={featuredPhone.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[400px] sm:h-[460px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating Overlay Badge */}
                <div className="absolute top-6 left-6 bg-[#050505]/85 backdrop-blur-md border border-[#D4AF37]/60 rounded-xl px-3.5 py-2 text-xs flex items-center gap-2 shadow-xl">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
                  <span className="gold-text-bright font-semibold">24K Solid Gold Electroplated</span>
                </div>

                <div className="absolute bottom-6 right-6 bg-[#050505]/90 backdrop-blur-md border border-[#D4AF37]/45 rounded-xl p-3 text-right shadow-2xl">
                  <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Stock Availability</p>
                  <p className="text-xs font-bold text-emerald-400 flex items-center gap-1 justify-end">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Ready to Ship
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
