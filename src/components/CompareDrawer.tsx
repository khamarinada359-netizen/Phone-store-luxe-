import React from 'react';
import { Phone, Currency } from '../types';
import { X, Scale, Sparkles, Check, PhoneCall, ArrowRight } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

interface CompareDrawerProps {
  phones: Phone[];
  currency: Currency;
  onClose: () => void;
  onRemovePhone: (phoneId: string) => void;
  onClearAll: () => void;
  onBuyNow: (phone: Phone) => void;
}

export const CompareDrawer: React.FC<CompareDrawerProps> = ({
  phones,
  currency,
  onClose,
  onRemovePhone,
  onClearAll,
  onBuyNow
}) => {
  if (phones.length === 0) return null;

  const specRows = [
    { label: 'Price', key: 'price' },
    { label: '24K Gold Finish', key: 'gold' },
    { label: 'Display', key: 'display' },
    { label: 'Processor', key: 'processor' },
    { label: 'Camera System', key: 'camera' },
    { label: 'Storage', key: 'storage' },
    { label: 'RAM', key: 'ram' },
    { label: 'Battery', key: 'battery' },
    { label: 'Material', key: 'material' },
    { label: 'Water Resistance', key: 'water' }
  ];

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-[#050505]/95 border-t-2 border-[#D4AF37]/40 backdrop-blur-xl shadow-2xl p-4 sm:p-6 max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-3">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="text-lg font-bold font-cinzel text-zinc-100">
              Side-by-Side <span className="gold-text-gradient">Smartphone Comparison</span> ({phones.length}/3)
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClearAll}
              className="text-xs text-zinc-400 hover:text-[#D4AF37] underline cursor-pointer"
            >
              Clear Comparison
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#0f0d08] border border-[#D4AF37]/30 text-zinc-300 hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Table Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-[#D4AF37]/20">
                <th className="p-3 w-40 text-zinc-400 font-mono uppercase text-[10px]">Specifications</th>
                {phones.map((phone) => (
                  <th key={phone.id} className="p-3 text-center min-w-[200px]">
                    <div className="relative bg-[#0f0d08] p-3 rounded-2xl border border-[#D4AF37]/30 space-y-2">
                      <button
                        onClick={() => onRemovePhone(phone.id)}
                        className="absolute top-2 right-2 text-zinc-500 hover:text-red-400 cursor-pointer"
                        title="Remove from compare"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <img
                        src={phone.image}
                        alt={phone.name}
                        referrerPolicy="no-referrer"
                        className="h-28 mx-auto object-contain"
                      />

                      <h4 className="font-bold text-zinc-100 font-cinzel line-clamp-1">{phone.name}</h4>

                      <div className="text-base font-extrabold font-cinzel gold-text-bright">
                        {currency.symbol}{Math.round(phone.price * currency.rate).toLocaleString()}
                      </div>

                      <button
                        onClick={() => onBuyNow(phone)}
                        className="w-full bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-[11px] uppercase tracking-wider py-1.5 rounded-lg transition font-cinzel cursor-pointer"
                      >
                        Buy Now
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10 font-sans">
              <tr>
                <td className="p-3 font-semibold text-[#D4AF37]">24K Gold Plated</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center">
                    {p.is24kGoldEdition ? (
                      <span className="inline-flex items-center gap-1 text-[#F3E5AB] font-bold bg-[#D4AF37]/20 px-2 py-0.5 rounded-full border border-[#D4AF37]/40">
                        <Check className="w-3.5 h-3.5" /> Authentic 24K
                      </span>
                    ) : (
                      <span className="text-zinc-500">Standard Frame</span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Display</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200">{p.specs.display}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Processor</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-[#F3E5AB] font-mono">{p.specs.processor}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Camera System</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200">{p.specs.camera}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">RAM Memory</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200 font-mono">{p.specs.ram}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Storage Option</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200 font-mono">{p.specs.storage}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Battery & Charging</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200">{p.specs.battery}</td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-semibold text-zinc-400">Frame & Finish</td>
                {phones.map((p) => (
                  <td key={p.id} className="p-3 text-center text-zinc-200">{p.specs.material}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
