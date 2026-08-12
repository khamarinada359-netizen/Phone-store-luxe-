import React from 'react';
import { Award, ShieldCheck, Truck, Headphones, Sparkles, PenTool } from 'lucide-react';

export const LuxuryFeatures: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: "24K Certificate of Authenticity",
      desc: "Every solid gold plated phone includes an official stamped authenticity seal detailing karat purity and serial number."
    },
    {
      icon: Headphones,
      title: "24/7 VIP Concierge Service",
      desc: "Direct access to your dedicated smartphone consultant via encrypted WhatsApp chat for orders, upgrades, and support."
    },
    {
      icon: Truck,
      title: "Insured Global Express Delivery",
      desc: "Shipped in armored luxury casing via priority DHL / FedEx express courier with full transit insurance."
    },
    {
      icon: PenTool,
      title: "Bespoke Laser Gold Engraving",
      desc: "Personalize your device frame or back plate with custom initials, coat of arms, or signature gold engraving."
    }
  ];

  return (
    <section className="py-16 bg-[#050505] border-y border-[#D4AF37]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-mono mb-2">
            <Sparkles className="w-4 h-4 text-[#F3E5AB]" />
            <span>The Aureus Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-cinzel text-zinc-100">
            Uncompromising <span className="gold-text-gradient">Luxury Services</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-2">
            Elevating mobile technology with haute-horlogerie precision and white-glove VIP care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="bg-[#0f0d08]/80 border border-[#D4AF37]/25 rounded-2xl p-6 hover:border-[#D4AF37]/65 transition duration-300 group space-y-3 relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-cinzel text-zinc-100 group-hover:text-[#F3E5AB] transition">
                  {f.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
