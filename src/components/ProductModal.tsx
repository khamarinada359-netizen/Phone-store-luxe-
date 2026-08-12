import React, { useState } from 'react';
import { Phone, Currency, ColorOption, StorageOption } from '../types';
import { X, Star, PhoneCall, ShoppingBag, ShieldCheck, Check, Sparkles, Cpu, Camera, Battery, HardDrive } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

interface ProductModalProps {
  phone: Phone | null;
  currency: Currency;
  onClose: () => void;
  onAddToCart: (phone: Phone, color: ColorOption, storage: StorageOption) => void;
  onBuyNow: (phone: Phone, color: ColorOption, storage: StorageOption) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  phone,
  currency,
  onClose,
  onAddToCart,
  onBuyNow
}) => {
  if (!phone) return null;

  const [selectedImage, setSelectedImage] = useState<string>(phone.image);
  const [selectedColor, setSelectedColor] = useState<ColorOption>(phone.colors[0]);
  const [selectedStorage, setSelectedStorage] = useState<StorageOption>(phone.storageOptions[0] || { size: '256 GB', price: phone.price });

  const finalPriceUSD = selectedStorage.price || phone.price;
  const convertedPrice = Math.round(finalPriceUSD * currency.rate);

  const images = phone.secondaryImages?.length ? phone.secondaryImages : [phone.image];

  // Custom WhatsApp Message with chosen config
  const customWhatsappMsg = `Hello Aureus Concierge, I would like to order the *${phone.name}*\nFinish: ${selectedColor.name}\nStorage: ${selectedStorage.size}\nPrice: ${currency.symbol}${convertedPrice.toLocaleString()}.\nPlease confirm delivery time.`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#050505]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#0f0d08] border border-[#D4AF37]/40 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-[#050505]/90 border border-[#D4AF37]/40 text-zinc-300 hover:text-[#D4AF37] p-2 rounded-full transition hover:scale-110"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-6 bg-[#050505] p-6 flex flex-col justify-between items-center border-b md:border-b-0 md:border-r border-[#D4AF37]/20">
            <div className="relative w-full h-80 flex items-center justify-center my-auto">
              <img
                src={selectedImage}
                alt={phone.name}
                referrerPolicy="no-referrer"
                className="max-h-72 w-auto object-contain transition-all duration-300 drop-shadow-[0_20px_20px_rgba(0,0,0,0.9)]"
              />
              {phone.badgeText && (
                <div className="absolute top-0 left-0 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-[9px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1 font-cinzel">
                  <Sparkles className="w-3 h-3" />
                  <span>{phone.badgeText}</span>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 pt-4 border-t border-[#D4AF37]/15 w-full justify-center">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-14 h-14 rounded-xl border-2 p-1 bg-[#0f0d08] overflow-hidden transition cursor-pointer ${
                      selectedImage === img
                        ? 'border-[#D4AF37] gold-glow'
                        : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover rounded-lg" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Configurator & Specifications */}
          <div className="md:col-span-6 p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            <div>
              <span className="text-xs text-[#D4AF37] font-mono tracking-widest uppercase font-semibold">
                {phone.brand}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-cinzel text-zinc-100 mt-1">
                {phone.name}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center text-[#D4AF37] text-xs">
                  <Star className="w-4 h-4 fill-[#D4AF37]" />
                  <span className="font-bold text-zinc-200 ml-1">{phone.rating.toFixed(1)}</span>
                </div>
                <span className="text-xs text-zinc-500">• {phone.reviewsCount} VIP Buyer Reviews</span>
                <span className="text-xs text-emerald-400 font-mono bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 ml-auto">
                  In Stock
                </span>
              </div>
            </div>

            {/* Price Display */}
            <div className="bg-[#050505] border border-[#D4AF37]/35 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-mono">Configured Price</span>
                <div className="text-3xl font-extrabold font-cinzel gold-text-bright mt-0.5">
                  {currency.symbol}{convertedPrice.toLocaleString()}
                </div>
              </div>
              <div className="text-right text-xs text-zinc-400">
                <span>Free Insured Courier</span>
                <span className="block text-[10px] text-[#D4AF37] font-mono">24K Certificate Included</span>
              </div>
            </div>

            {/* Finish Color Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                <span>Select Luxury Finish:</span>
                <span className="text-[#D4AF37] font-medium">{selectedColor.name}</span>
              </label>
              <div className="flex items-center gap-3">
                {phone.colors.map((color) => (
                  <button
                    key={color.code}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs transition cursor-pointer ${
                      selectedColor.code === color.code
                        ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#F3E5AB]'
                        : 'border-zinc-800 bg-[#050505] text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-[#D4AF37]/30 inline-block"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                    {selectedColor.code === color.code && <Check className="w-3.5 h-3.5 text-[#D4AF37] ml-1" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Storage Size Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 flex items-center justify-between">
                <span>Select Storage Variant:</span>
                <span className="text-[#D4AF37] font-medium">{selectedStorage.size}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {phone.storageOptions.map((st) => (
                  <button
                    key={st.size}
                    onClick={() => setSelectedStorage(st)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition text-center cursor-pointer ${
                      selectedStorage.size === st.size
                        ? 'border-[#D4AF37] bg-[#D4AF37]/20 text-[#F3E5AB] font-bold'
                        : 'border-zinc-800 bg-[#050505] text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <span>{st.size}</span>
                    <span className="block text-[10px] text-zinc-500 font-mono mt-0.5">
                      {currency.symbol}{Math.round(st.price * currency.rate).toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="space-y-2 pt-2 border-t border-[#D4AF37]/15">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] font-mono">
                Technical Specifications
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#050505] p-2.5 rounded-xl border border-[#D4AF37]/15 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-zinc-500 block">Processor</span>
                    <span className="text-zinc-200 font-medium truncate block">{phone.specs.processor}</span>
                  </div>
                </div>

                <div className="bg-[#050505] p-2.5 rounded-xl border border-[#D4AF37]/15 flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-zinc-500 block">Camera System</span>
                    <span className="text-zinc-200 font-medium truncate block">{phone.specs.camera}</span>
                  </div>
                </div>

                <div className="bg-[#050505] p-2.5 rounded-xl border border-[#D4AF37]/15 flex items-center gap-2">
                  <Battery className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-zinc-500 block">Battery & Charge</span>
                    <span className="text-zinc-200 font-medium truncate block">{phone.specs.battery}</span>
                  </div>
                </div>

                <div className="bg-[#050505] p-2.5 rounded-xl border border-[#D4AF37]/15 flex items-center gap-2">
                  <HardDrive className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-zinc-500 block">Memory RAM</span>
                    <span className="text-zinc-200 font-medium truncate block">{phone.specs.ram}</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-zinc-400 pt-1">
                <strong>Craftsmanship Material:</strong> {phone.specs.material}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4 border-t border-[#D4AF37]/20">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onAddToCart(phone, selectedColor, selectedStorage);
                    onClose();
                  }}
                  className="bg-[#050505] hover:bg-[#12100a] text-[#F3E5AB] border border-[#D4AF37]/40 font-bold text-xs py-3.5 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer font-cinzel"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  onClick={() => {
                    onBuyNow(phone, selectedColor, selectedStorage);
                    onClose();
                  }}
                  className="bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-wider py-3.5 rounded-xl transition shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 cursor-pointer font-cinzel"
                >
                  <span>Buy Now</span>
                </button>
              </div>

              <a
                href={`${STORE_WHATSAPP_LINK}?text=${encodeURIComponent(customWhatsappMsg)}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 font-semibold text-xs py-3 rounded-xl transition flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>Order directly via WhatsApp Concierge</span>
              </a>
            </div>

            <div className="text-[10px] text-zinc-500 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Includes 2-Year International Warranty & Complimentary VIP Concierge Setup
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
