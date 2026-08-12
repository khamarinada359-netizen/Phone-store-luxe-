import React, { useState } from 'react';
import { PhoneCall, X, MessageSquare, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickPrompts = [
    {
      title: "Order a 24K Gold Smartphone",
      msg: "Hello Aureus Concierge, I would like to order a 24K Gold Flagship Smartphone."
    },
    {
      title: "Request Custom Engraving",
      msg: "Hello Aureus Concierge, I wish to request custom name/monogram gold engraving on my phone."
    },
    {
      title: "Track Luxury Delivery",
      msg: "Hello Aureus Concierge, I need assistance tracking my luxury smartphone shipment."
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
      {/* Quick Menu Popup */}
      {isOpen && (
        <div className="bg-zinc-950 border border-emerald-500/40 rounded-2xl p-4 shadow-2xl max-w-xs w-full space-y-3 animate-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold text-zinc-100 font-cinzel">Aureus VIP WhatsApp Concierge</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-zinc-100 p-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-zinc-300">
            Welcome to Aureus Mobile. Select a quick topic below to connect directly with our luxury phone specialist on WhatsApp:
          </p>

          <div className="space-y-1.5">
            {quickPrompts.map((p, idx) => (
              <a
                key={idx}
                href={`${STORE_WHATSAPP_LINK}?text=${encodeURIComponent(p.msg)}`}
                target="_blank"
                rel="noreferrer"
                className="block text-xs bg-zinc-900 hover:bg-emerald-950 text-zinc-200 hover:text-emerald-300 border border-zinc-800 hover:border-emerald-500/50 p-2.5 rounded-xl transition font-medium text-left"
              >
                {p.title}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> End-to-end Encrypted
            </span>
            <a
              href={STORE_WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 font-bold hover:underline"
            >
              Direct Chat &rarr;
            </a>
          </div>
        </div>
      )}

      {/* Main Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white p-3.5 rounded-full shadow-2xl shadow-emerald-500/30 flex items-center justify-center transition transform hover:scale-110 active:scale-95 group border border-emerald-400/40 cursor-pointer"
        aria-label="Contact WhatsApp Concierge"
      >
        <PhoneCall className="w-6 h-6 text-white" />

        {/* Live Status Badge */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-zinc-950"></span>
        </span>
      </button>
    </div>
  );
};
