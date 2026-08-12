/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, CartItem, Currency, ColorOption, StorageOption } from './types';
import { PHONES_DATA, REVIEWS_DATA, CURRENCIES } from './data/phones';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SpecialOffers } from './components/SpecialOffers';
import { ProductGrid } from './components/ProductGrid';
import { ProductModal } from './components/ProductModal';
import { CompareDrawer } from './components/CompareDrawer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { LuxuryFeatures } from './components/LuxuryFeatures';
import { CustomerReviews } from './components/CustomerReviews';
import { Footer } from './components/Footer';
import { Sparkles, ShoppingBag, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Quick View Modal State
  const [quickViewPhone, setQuickViewPhone] = useState<Phone | null>(null);

  // Compare State (Up to 3 phones)
  const [comparedPhones, setComparedPhones] = useState<Phone[]>([]);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Featured Hero Phone
  const featuredPhone = PHONES_DATA[0];

  // Special Offers Phones
  const specialPhones = PHONES_DATA.filter((p) => p.isSpecialOffer);

  // Cart Handler Actions
  const handleAddToCart = (phone: Phone, color?: ColorOption, storage?: StorageOption) => {
    const chosenColor = color || phone.colors[0];
    const chosenStorage = storage || phone.storageOptions[0] || { size: '256 GB', price: phone.price };
    const cartItemId = `${phone.id}-${chosenColor.code}-${chosenStorage.size}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          phone,
          selectedColor: chosenColor,
          selectedStorage: chosenStorage,
          quantity: 1
        }
      ];
    });

    triggerToast(`Added "${phone.name}" (${chosenStorage.size}) to Shopping Bag`);
  };

  const handleBuyNow = (phone: Phone, color?: ColorOption, storage?: StorageOption) => {
    handleAddToCart(phone, color, storage);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
      );
    }
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  // Comparison Toggle
  const handleCompareToggle = (phone: Phone) => {
    setComparedPhones((prev) => {
      const exists = prev.some((p) => p.id === phone.id);
      if (exists) {
        return prev.filter((p) => p.id !== phone.id);
      } else {
        if (prev.length >= 3) {
          triggerToast("You can compare up to 3 smartphones at a time.");
          return prev;
        }
        triggerToast(`Added "${phone.name}" to Comparison Sheet`);
        return [...prev, phone];
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-zinc-100 flex flex-col font-sans selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-zinc-900 border border-amber-400 text-zinc-100 text-xs px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 font-medium animate-in slide-in-from-top-4 duration-300 gold-glow">
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Navigation */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        currency={currency}
        onSelectCurrency={setCurrency}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Hero Showcase Section */}
      <Hero
        featuredPhone={featuredPhone}
        currency={currency}
        onQuickView={(p) => setQuickViewPhone(p)}
        onBuyNow={(p) => handleBuyNow(p)}
      />

      {/* Special Flash Offers */}
      <SpecialOffers
        specialPhones={specialPhones}
        currency={currency}
        onQuickView={(p) => setQuickViewPhone(p)}
        onBuyNow={(p) => handleBuyNow(p)}
      />

      {/* Main Smartphone Catalog */}
      <ProductGrid
        phones={PHONES_DATA}
        currency={currency}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onQuickView={(p) => setQuickViewPhone(p)}
        onBuyNow={(p) => handleBuyNow(p)}
        comparedPhones={comparedPhones}
        onCompareToggle={handleCompareToggle}
      />

      {/* Luxury VIP Store Features */}
      <LuxuryFeatures />

      {/* Verified VIP Reviews */}
      <CustomerReviews reviews={REVIEWS_DATA} />

      {/* Footer */}
      <Footer />

      {/* Quick View Product Modal */}
      {quickViewPhone && (
        <ProductModal
          phone={quickViewPhone}
          currency={currency}
          onClose={() => setQuickViewPhone(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {/* Side-by-Side Compare Drawer */}
      <CompareDrawer
        phones={comparedPhones}
        currency={currency}
        onClose={() => setComparedPhones([])}
        onRemovePhone={(id) => setComparedPhones((prev) => prev.filter((p) => p.id !== id))}
        onClearAll={() => setComparedPhones([])}
        onBuyNow={(p) => handleBuyNow(p)}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Persistent Floating WhatsApp Concierge Button */}
      <WhatsAppFloatingButton />

    </div>
  );
}
