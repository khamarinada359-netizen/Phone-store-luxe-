import React, { useState, useMemo } from 'react';
import { Phone, Currency, CategoryType } from '../types';
import { ProductCard } from './ProductCard';
import { Filter, SlidersHorizontal, Search, Sparkles, RefreshCw } from 'lucide-react';

interface ProductGridProps {
  phones: Phone[];
  currency: Currency;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onQuickView: (phone: Phone) => void;
  onBuyNow: (phone: Phone) => void;
  comparedPhones: Phone[];
  onCompareToggle: (phone: Phone) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  phones,
  currency,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onQuickView,
  onBuyNow,
  comparedPhones,
  onCompareToggle
}) => {
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'All Smartphones' },
    { id: 'latest', label: 'Latest Releases' },
    { id: 'bestseller', label: 'Best Sellers' },
    { id: 'special_offer', label: 'Special Offers' },
    { id: 'foldable', label: 'Foldables' },
    { id: 'flagship', label: '24K Gold Flagships' }
  ];

  const filteredPhones = useMemo(() => {
    return phones.filter((phone) => {
      // Category check
      if (activeCategory !== 'all') {
        if (!phone.category.includes(activeCategory as CategoryType)) {
          return false;
        }
      }

      // Brand check
      if (selectedBrand !== 'all' && phone.brand !== selectedBrand) {
        return false;
      }

      // Search query check
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = phone.name.toLowerCase().includes(query);
        const matchBrand = phone.brand.toLowerCase().includes(query);
        const matchDesc = phone.description.toLowerCase().includes(query);
        const matchSpecs = Object.values(phone.specs).some((val) => typeof val === 'string' && val.toLowerCase().includes(query));
        if (!matchName && !matchBrand && !matchDesc && !matchSpecs) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount; // popular
    });
  }, [phones, activeCategory, selectedBrand, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Title & Filter Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-mono mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Exclusive Flagship Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-cinzel text-zinc-100">
            Explore <span className="gold-text-gradient">Luxury Phones</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Browse our hand-selected 24K gold plated, titanium, and foldable flagship smartphones.
          </p>
        </div>

        {/* Sort & Brand Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Brand Filter */}
          <div className="flex items-center gap-2 bg-[#0f0d08] border border-[#D4AF37]/35 rounded-xl px-3 py-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-zinc-400 hidden sm:inline">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-transparent text-[#F3E5AB] font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-[#0f0d08] text-zinc-200">All Brands</option>
              <option value="AUREUS EXCLUSIVE" className="bg-[#0f0d08] text-zinc-200">Aureus Exclusive</option>
              <option value="AUREUS PRO" className="bg-[#0f0d08] text-zinc-200">Aureus Pro</option>
              <option value="SPECIAL EDITION" className="bg-[#0f0d08] text-zinc-200">Special Edition</option>
            </select>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 bg-[#0f0d08] border border-[#D4AF37]/35 rounded-xl px-3 py-2 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-zinc-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-[#F3E5AB] font-semibold focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-[#0f0d08] text-zinc-200">Most Popular</option>
              <option value="price-asc" className="bg-[#0f0d08] text-zinc-200">Price: Low to High</option>
              <option value="price-desc" className="bg-[#0f0d08] text-zinc-200">Price: High to Low</option>
              <option value="rating" className="bg-[#0f0d08] text-zinc-200">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold transition duration-300 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#050505] font-black shadow-lg shadow-[#D4AF37]/20 font-cinzel'
                : 'bg-[#0f0d08] text-zinc-400 hover:text-[#F3E5AB] hover:bg-[#15120a] border border-[#D4AF37]/15'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results Stats */}
      <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-[#D4AF37]/15 pb-3">
        <span>Showing <strong className="text-[#F3E5AB] font-semibold">{filteredPhones.length}</strong> luxury smartphones</span>
        {searchQuery && (
          <span className="flex items-center gap-1 text-[#D4AF37]">
            Search: "{searchQuery}"
            <button
              onClick={() => onSearchChange('')}
              className="ml-2 underline text-zinc-400 hover:text-zinc-100"
            >
              Clear
            </button>
          </span>
        )}
      </div>

      {/* Product Grid */}
      {filteredPhones.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhones.map((phone) => (
            <ProductCard
              key={phone.id}
              phone={phone}
              currency={currency}
              onQuickView={onQuickView}
              onBuyNow={onBuyNow}
              onCompareToggle={onCompareToggle}
              isCompared={comparedPhones.some((p) => p.id === phone.id)}
            />
          ))}
        </div>
      ) : (
        /* Empty Search / Filter State */
        <div className="bg-zinc-900/60 border border-amber-500/20 rounded-2xl p-12 text-center space-y-4 max-w-lg mx-auto my-12">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8 text-amber-400" />
          </div>
          <h3 className="text-xl font-bold font-serif text-zinc-100">No Smartphones Found</h3>
          <p className="text-zinc-400 text-sm">
            We couldn't find any smartphones matching your filter criteria or search query.
          </p>
          <button
            onClick={() => {
              onSelectCategory('all');
              setSelectedBrand('all');
              onSearchChange('');
            }}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs px-6 py-3 rounded-xl transition"
          >
            <RefreshCw className="w-4 h-4" /> Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
