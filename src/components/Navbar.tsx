import React, { useState } from 'react';
import { Smartphone, ShoppingBag, Search, PhoneCall, Sparkles, X, Menu, ShieldCheck } from 'lucide-react';
import { CartItem, Currency, CurrencyCode } from '../types';
import { CURRENCIES, STORE_WHATSAPP_LINK } from '../data/phones';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  currency: Currency;
  onSelectCurrency: (currency: Currency) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  onOpenCart,
  currency,
  onSelectCurrency,
  searchQuery,
  onSearchChange,
  activeCategory,
  onSelectCategory
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { id: 'all', label: 'All Phones' },
    { id: 'latest', label: 'Latest Releases' },
    { id: 'bestseller', label: 'Best Sellers' },
    { id: 'special_offer', label: 'Special Offers' },
    { id: 'foldable', label: 'Foldables' },
    { id: 'flagship', label: '24K Gold Flagships' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-[#D4AF37]/30 shadow-2xl">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#050505] via-[#1a1505] to-[#050505] text-[#D4AF37] text-xs py-2 px-4 text-center border-b border-[#D4AF37]/15 flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#F3E5AB] animate-pulse" />
        <span className="tracking-wider uppercase text-[11px] font-medium">
          <strong className="text-[#FFF099] font-bold">AUREUS VIP ATELIER:</strong> Complimentary Worldwide Insured Delivery & 24K Certificate of Authenticity
        </span>
        <a
          href={STORE_WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-[#FFF099] transition ml-2 font-semibold hidden md:inline-flex items-center gap-1"
        >
          <PhoneCall className="w-3 h-3 text-emerald-400" />
          WhatsApp Concierge
        </a>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zinc-400 hover:text-[#D4AF37] p-2"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] p-[1px] shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#050505] rounded-[11px] flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-[#D4AF37]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-[0.18em] gold-text-gradient font-cinzel">
                AUREUS
              </span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/90 font-mono -mt-1 font-semibold">
                Haute Mobile Atelier
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 border border-[#D4AF37]/20 bg-[#0f0d08]/80 p-1.5 rounded-full px-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onSelectCategory(link.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
                activeCategory === link.id
                  ? 'bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] shadow-md shadow-[#D4AF37]/25 font-bold'
                  : 'text-zinc-300 hover:text-[#F3E5AB] hover:bg-[#D4AF37]/10'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Tools: Currency, Search, WhatsApp, Bag */}
        <div className="flex items-center space-x-3">
          {/* Currency Switcher */}
          <div className="relative">
            <select
              value={currency.code}
              onChange={(e) => {
                const found = CURRENCIES.find((c) => c.code === (e.target.value as CurrencyCode));
                if (found) onSelectCurrency(found);
              }}
              className="bg-[#0f0d08] border border-[#D4AF37]/35 text-[#F3E5AB] text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#D4AF37] cursor-pointer hover:border-[#D4AF37] transition"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-[#0f0d08] text-zinc-200">
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Search Toggle */}
          <div className="relative">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-zinc-300 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition"
              title="Search Smartphones"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* WhatsApp Direct Ordering Link */}
          <a
            href={STORE_WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-md shadow-emerald-950/40 transition transform active:scale-95"
            title="Order via WhatsApp Concierge"
          >
            <PhoneCall className="w-3.5 h-3.5 text-white" />
            <span>WhatsApp Order</span>
          </a>

          {/* Shopping Bag Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2 text-[#D4AF37] hover:text-[#F3E5AB] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/35 rounded-lg transition group"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-[#F3E5AB] to-[#D4AF37] text-[#050505] font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border border-[#050505] shadow-md">
                {totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Input Bar Expandable */}
      {isSearchOpen && (
        <div className="bg-zinc-900 border-t border-b border-amber-500/20 py-3 px-4 animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-3xl mx-auto flex items-center gap-2">
            <Search className="w-5 h-5 text-amber-400" />
            <input
              type="text"
              placeholder="Search by phone name, specs (24K Gold, Foldable, Titanium, 1TB)..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-transparent text-zinc-100 text-sm focus:outline-none placeholder-zinc-500 font-medium"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="text-xs text-amber-400 hover:underline px-2"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-zinc-400 hover:text-amber-300 p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-zinc-950 border-b border-amber-500/30 px-4 py-4 space-y-2">
          <p className="text-xs uppercase tracking-widest text-amber-400 font-mono mb-2">
            Boutique Categories
          </p>
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onSelectCategory(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition ${
                  activeCategory === link.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold'
                    : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
            <span className="text-xs text-zinc-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Official Gold Warranty Included
            </span>
            <a
              href={STORE_WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-emerald-400 font-medium hover:underline flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" /> Order on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
