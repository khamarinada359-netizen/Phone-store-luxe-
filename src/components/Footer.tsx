import React, { useState } from 'react';
import { Smartphone, PhoneCall, Mail, MapPin, ShieldCheck, Sparkles, Send, Check } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050505] border-t border-[#D4AF37]/25 text-zinc-400 text-xs">
      {/* Top VIP Newsletter Bar */}
      <div className="bg-[#0f0d08] border-b border-[#D4AF37]/15 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold font-cinzel text-zinc-100 flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              Join the <span className="gold-text-gradient">Aureus VIP Registry</span>
            </h3>
            <p className="text-zinc-400 text-xs">
              Receive private invitations to limited 24K gold edition drops and luxury smartphone releases.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex gap-2 w-full max-w-md">
            <input
              type="email"
              required
              placeholder="Enter your VIP email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#050505] border border-[#D4AF37]/35 rounded-xl px-4 py-3 text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37] flex-1 font-medium"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition flex items-center gap-1.5 shrink-0 font-cinzel cursor-pointer"
            >
              {subscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              <span>{subscribed ? 'Subscribed' : 'Join VIP'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <a href="#" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] p-[1px]">
              <div className="w-full h-full bg-[#050505] rounded-[11px] flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-[#D4AF37]" />
              </div>
            </div>
            <span className="text-xl font-black tracking-widest gold-text-gradient font-cinzel">
              AUREUS
            </span>
          </a>

          <p className="text-zinc-400 leading-relaxed font-light">
            The global authority in 24K gold plated smartphones, bespoke luxury titanium flagships, and white-glove mobile technology concierge services.
          </p>

          <div className="flex items-center gap-2 text-emerald-400 text-xs">
            <PhoneCall className="w-4 h-4" />
            <a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:underline font-semibold">
              WhatsApp VIP Concierge (+1 234 567 8901)
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold font-cinzel text-[#D4AF37] uppercase tracking-wider mb-4">
            Boutique Collections
          </h4>
          <ul className="space-y-2.5">
            <li><a href="#catalog" className="hover:text-[#F3E5AB] transition">24K Gold Sovereign Series</a></li>
            <li><a href="#catalog" className="hover:text-[#F3E5AB] transition">Apex Foldable Cinema Phones</a></li>
            <li><a href="#catalog" className="hover:text-[#F3E5AB] transition">Titanium Pro Max Edition</a></li>
            <li><a href="#catalog" className="hover:text-[#F3E5AB] transition">Champagne Silk Lumina</a></li>
            <li><a href="#catalog" className="hover:text-[#F3E5AB] transition">Special Flash Offers</a></li>
          </ul>
        </div>

        {/* Support & Warranty */}
        <div>
          <h4 className="text-sm font-bold font-cinzel text-[#D4AF37] uppercase tracking-wider mb-4">
            VIP Services
          </h4>
          <ul className="space-y-2.5">
            <li><a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-[#F3E5AB] transition">Custom Gold Monogram Engraving</a></li>
            <li><a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-[#F3E5AB] transition">24K Authenticity Certificate Verification</a></li>
            <li><a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-[#F3E5AB] transition">Insured Global Express Courier</a></li>
            <li><a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-[#F3E5AB] transition">2-Year International Hardware Warranty</a></li>
            <li><a href={STORE_WHATSAPP_LINK} target="_blank" rel="noreferrer" className="hover:text-[#F3E5AB] transition">Trade-In & Upgrade Program</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold font-cinzel text-[#D4AF37] uppercase tracking-wider mb-4">
            Headquarters
          </h4>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <span>AUREUS Flagship Boutique, Golden Mile 1, Geneva & Dubai</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>concierge@aureus-mobile.com</span>
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>Encrypted WhatsApp Checkout Available</span>
          </p>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[#D4AF37]/15 py-6 px-4 bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>&copy; {new Date().getFullYear()} AUREUS Luxury Smartphone Store. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>24K Gold Certified</span>
            <span>•</span>
            <span>Worldwide Express Shipping</span>
            <span>•</span>
            <span>WhatsApp Ordering</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
