import React from 'react';
import { Review } from '../types';
import { Star, ShieldCheck, Quote } from 'lucide-react';

interface CustomerReviewsProps {
  reviews: Review[];
}

export const CustomerReviews: React.FC<CustomerReviewsProps> = ({ reviews }) => {
  return (
    <section className="py-16 bg-[#050505] relative overflow-hidden border-b border-[#D4AF37]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs uppercase tracking-widest font-mono mb-2">
            <Star className="w-4 h-4 fill-[#D4AF37]" />
            <span>Verified Client Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-cinzel text-zinc-100">
            What Our <span className="gold-text-gradient">VIP Buyers Say</span>
          </h2>
          <p className="text-zinc-400 text-sm mt-2">
            Trusted by executives, collectors, and connoisseurs across over 50 countries worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-[#0f0d08]/90 border border-[#D4AF37]/25 rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#D4AF37]/55 transition shadow-xl space-y-4"
            >
              <Quote className="w-8 h-8 text-[#D4AF37]/20 absolute top-4 right-4" />

              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-light italic">
                  "{r.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/45"
                />
                <div className="text-xs">
                  <h4 className="font-bold text-zinc-100 font-cinzel">{r.author}</h4>
                  <p className="text-[10px] text-[#D4AF37] font-mono">{r.location}</p>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{r.phoneModel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
