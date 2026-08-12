import React from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles } from 'lucide-react';

interface TravelCategoriesProps {
  onSelectCategory: (categoryName: string) => void;
}

export const TravelCategories: React.FC<TravelCategoriesProps> = ({ onSelectCategory }) => {
  const categories = [
    { title: 'Beach Holidays', icon: '🏖️', count: '18 Tours', type: 'Beach' },
    { title: 'Honeymoon', icon: '💕', count: '12 Tours', type: 'Honeymoon' },
    { title: 'Family Trips', icon: '👨‍👩‍👧', count: '24 Tours', type: 'Family' },
    { title: 'Adventure', icon: '🏔️', count: '15 Tours', type: 'Adventure' },
    { title: 'City Breaks', icon: '🏙️', count: '20 Tours', type: 'City Breaks' },
    { title: 'Cultural Tours', icon: '🕌', count: '16 Tours', type: 'Cultural' },
    { title: 'Luxury Travel', icon: '💎', count: '22 Tours', type: 'Luxury' },
    { title: 'Backpacking', icon: '🎒', count: '10 Tours', type: 'Backpacking' },
    { title: 'International', icon: '✈️', count: '35 Tours', type: 'International' },
    { title: 'Wellness Retreats', icon: '🧘', count: '9 Tours', type: 'Wellness' },
  ];

  return (
    <section className="py-16 text-white border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1">
          <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
            Explore Your Vibe
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
            Travel Categories
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm mt-2 font-light">
            Filter curated trips based on your unique travel style and personal preferences.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectCategory(cat.type)}
              className="p-5 backdrop-blur-xl bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-[#F27D26]/50 transition-all text-center group cursor-pointer shadow-lg"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h3 className="font-serif text-sm font-medium text-white group-hover:text-[#F27D26] transition-colors">
                {cat.title}
              </h3>
              <span className="text-[10px] text-[#D4B483] font-bold uppercase tracking-wider mt-1 block">
                {cat.count}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
