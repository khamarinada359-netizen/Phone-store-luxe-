import React, { useState } from 'react';
import { CartItem, Currency } from '../types';
import { X, ShoppingBag, Trash2, Plus, Minus, PhoneCall, ShieldCheck, Tag, ArrowRight, Sparkles, Check } from 'lucide-react';
import { STORE_WHATSAPP_LINK } from '../data/phones';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  currency: Currency;
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscountUSD, setAppliedDiscountUSD] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

  const rawSubtotalUSD = cartItems.reduce(
    (sum, item) => sum + (item.selectedStorage.price || item.phone.price) * item.quantity,
    0
  );

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'AUREUSVIP') {
      setAppliedDiscountUSD(200);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try "AUREUSVIP" for $200 VIP discount');
    }
  };

  const finalTotalUSD = Math.max(0, rawSubtotalUSD - appliedDiscountUSD);
  const convertedTotal = Math.round(finalTotalUSD * currency.rate);

  // Formatted WhatsApp order summary
  const generateWhatsAppOrderText = () => {
    let msg = `*AUREUS LUXURY MOBILE ORDER SUMMARY*\n\n`;
    cartItems.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.phone.name}*\n`;
      msg += `   • Finish: ${item.selectedColor.name}\n`;
      msg += `   • Storage: ${item.selectedStorage.size}\n`;
      msg += `   • Qty: ${item.quantity}\n`;
      msg += `   • Price: ${currency.symbol}${Math.round(item.selectedStorage.price * currency.rate).toLocaleString()}\n\n`;
    });

    if (appliedDiscountUSD > 0) {
      msg += `VIP Discount: -${currency.symbol}${Math.round(appliedDiscountUSD * currency.rate).toLocaleString()}\n`;
    }
    msg += `*FINAL TOTAL: ${currency.symbol}${convertedTotal.toLocaleString()}*\n\n`;
    msg += `Please confirm payment & delivery details.`;
    return encodeURIComponent(msg);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#050505]/85 backdrop-blur-md flex justify-end animate-in fade-in duration-200">
      <div className="bg-[#050505] border-l border-[#D4AF37]/35 w-full max-w-md h-full flex flex-col justify-between shadow-2xl relative">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="text-xl font-bold font-cinzel text-zinc-100">
              Luxury <span className="gold-text-gradient">Shopping Bag</span>
            </h3>
            <span className="text-xs font-mono text-zinc-400">({cartItems.length})</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#0f0d08] border border-[#D4AF37]/30 text-zinc-400 hover:text-[#D4AF37] transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Items Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-12 h-12 text-zinc-700 mx-auto" />
              <p className="text-zinc-300 font-cinzel text-lg">Your Bag is Empty</p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Explore our 24K gold smartphones catalog and select your device.
              </p>
              <button
                onClick={onClose}
                className="mt-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-xs uppercase tracking-wider px-6 py-2.5 rounded-xl cursor-pointer font-cinzel"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemPrice = Math.round(item.selectedStorage.price * currency.rate);

              return (
                <div
                  key={item.id}
                  className="bg-[#0f0d08]/90 border border-[#D4AF37]/25 rounded-2xl p-4 flex gap-4 items-center relative group"
                >
                  <img
                    src={item.phone.image}
                    alt={item.phone.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-20 object-contain bg-[#050505] p-1 rounded-xl"
                  />

                  <div className="flex-1 space-y-1">
                    <h4 className="text-sm font-bold font-cinzel text-zinc-100 line-clamp-1">
                      {item.phone.name}
                    </h4>

                    <div className="text-[11px] text-zinc-400 flex items-center gap-2">
                      <span className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full border border-[#D4AF37]/40 inline-block" style={{ backgroundColor: item.selectedColor.hex }} />
                        {item.selectedColor.name}
                      </span>
                      <span>•</span>
                      <span className="font-mono text-[#F3E5AB]">{item.selectedStorage.size}</span>
                    </div>

                    <div className="text-sm font-bold text-[#F3E5AB] font-cinzel">
                      {currency.symbol}{itemPrice.toLocaleString()}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2 bg-[#050505] border border-[#D4AF37]/20 rounded-lg px-2 py-0.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="text-zinc-400 hover:text-[#D4AF37] p-0.5 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono text-zinc-200 px-1">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="text-zinc-400 hover:text-[#D4AF37] p-0.5 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-zinc-500 hover:text-red-400 text-xs p-1 cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Promo Code & Order Checkout Footer */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-[#D4AF37]/20 bg-[#050505] space-y-4">
            {/* Promo Code Box */}
            <div className="space-y-1">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo code (e.g. AUREUSVIP)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="bg-[#0f0d08] border border-[#D4AF37]/30 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37] flex-1 uppercase tracking-wider"
                />
                <button
                  onClick={handleApplyPromo}
                  className="bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#050505] text-xs font-bold px-3 py-2 rounded-xl transition cursor-pointer font-cinzel"
                >
                  Apply
                </button>
              </div>
              {appliedDiscountUSD > 0 && (
                <p className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                  <Check className="w-3 h-3" /> VIP Discount Applied (${appliedDiscountUSD} OFF)
                </p>
              )}
              {promoError && (
                <p className="text-[10px] text-rose-400 font-mono">{promoError}</p>
              )}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-zinc-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-zinc-200">{currency.symbol}{Math.round(rawSubtotalUSD * currency.rate).toLocaleString()}</span>
              </div>
              {appliedDiscountUSD > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>VIP Coupon Discount</span>
                  <span>-{currency.symbol}{Math.round(appliedDiscountUSD * currency.rate).toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Express Courier & Insured Delivery</span>
                <span className="text-[#D4AF37] font-bold">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-zinc-100 pt-2 border-t border-[#D4AF37]/20">
                <span>Total Amount</span>
                <span className="text-xl gold-text-bright font-cinzel">{currency.symbol}{convertedTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout CTAs */}
            <div className="space-y-2">
              <a
                href={`${STORE_WHATSAPP_LINK}?text=${generateWhatsAppOrderText()}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3.5 rounded-xl transition shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Instant WhatsApp Order Checkout</span>
              </a>

              <button
                onClick={() => setIsCheckoutSuccess(true)}
                className="w-full bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] hover:from-[#FFF099] hover:to-[#D4AF37] text-[#050505] font-black text-xs uppercase tracking-wider py-3 rounded-xl transition flex items-center justify-center gap-1 cursor-pointer font-cinzel"
              >
                <span>Direct Card / Vault Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[10px] text-zinc-500 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#D4AF37]" /> 256-Bit Encrypted Luxury Checkout
            </p>
          </div>
        )}

      </div>

      {/* Simulated Direct Card Checkout Confirmation Dialog */}
      {isCheckoutSuccess && (
        <div className="fixed inset-0 z-50 bg-[#050505]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f0d08] border border-[#D4AF37]/40 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center mx-auto text-[#D4AF37]">
              <Sparkles className="w-8 h-8 text-[#F3E5AB]" />
            </div>
            <h3 className="text-2xl font-black font-cinzel text-zinc-100">
              Order Reservation Confirmed
            </h3>
            <p className="text-sm text-zinc-300">
              Your luxury smartphone reservation for <strong className="gold-text-bright">{currency.symbol}{convertedTotal.toLocaleString()}</strong> has been submitted.
            </p>
            <p className="text-xs text-zinc-400">
              An Aureus VIP Concierge representative will contact you shortly to complete payment verification and white-glove delivery scheduling.
            </p>
            <button
              onClick={() => {
                setIsCheckoutSuccess(false);
                onClearCart();
                onClose();
              }}
              className="w-full bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black text-xs uppercase tracking-wider py-3 rounded-xl font-cinzel cursor-pointer"
            >
              Back to Store
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
