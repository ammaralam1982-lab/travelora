import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PACKAGES } from '../data/travelData';
import { Package } from '../types';
import {
  Clock,
  Star,
  CheckCircle2,
  Heart,
  Calendar,
  Flame,
  ArrowRight,
  MapPin,
  Building2,
} from 'lucide-react';

interface FeaturedPackagesProps {
  onSelectPackage: (pkgId: string) => void;
  onBookPackage: (pkg: Package) => void;
  wishlistIds: string[];
  onToggleWishlist: (pkgId: string) => void;
  selectedDestinationFilter?: string;
  selectedTypeFilter?: string;
}

export const FeaturedPackages: React.FC<FeaturedPackagesProps> = ({
  onSelectPackage,
  onBookPackage,
  wishlistIds,
  onToggleWishlist,
  selectedDestinationFilter,
  selectedTypeFilter,
}) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Luxury', 'Honeymoon', 'Cultural', 'Adventure', 'Wellness'];

  let filteredPackages = PACKAGES;
  if (selectedDestinationFilter) {
    filteredPackages = filteredPackages.filter((p) =>
      p.destinationName.toLowerCase().includes(selectedDestinationFilter.toLowerCase())
    );
  }
  if (selectedTypeFilter) {
    filteredPackages = filteredPackages.filter((p) => p.travelType === selectedTypeFilter);
  } else if (activeCategory !== 'All') {
    filteredPackages = filteredPackages.filter((p) => p.travelType === activeCategory);
  }

  return (
    <section id="tours" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              Curated Travel Experiences
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
              Featured Tour Packages
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm sm:text-base mt-2 max-w-xl font-light">
              All-inclusive itineraries designed by regional specialists featuring 5-star hotels, private transfers, and unique local excursions.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 mt-6 md:mt-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#F27D26] text-white shadow-lg shadow-[#F27D26]/20'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => {
            const isWishlisted = wishlistIds.includes(pkg.id);

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/50 transition-all shadow-xl flex flex-col group"
              >
                {/* Hero Image Container */}
                <div className="relative h-60 overflow-hidden cursor-pointer" onClick={() => onSelectPackage(pkg.id)}>
                  <img
                    src={pkg.heroImage}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-black/40" />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                    <span className="px-3 py-1 bg-[#050B18]/80 backdrop-blur-md rounded-lg text-[10px] font-bold text-[#D4B483] border border-white/10 uppercase tracking-wider">
                      {pkg.travelType}
                    </span>
                    {pkg.isDeal && (
                      <span className="px-2.5 py-1 bg-[#F27D26] text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1">
                        <Flame className="w-3 h-3" />
                        <span>{pkg.discountPercent}% OFF</span>
                      </span>
                    )}
                  </div>

                  {/* Wishlist Heart */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(pkg.id);
                    }}
                    className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all cursor-pointer z-10 ${
                      isWishlisted
                        ? 'bg-[#F27D26] text-white'
                        : 'bg-[#050B18]/70 text-white/80 hover:text-white hover:bg-[#F27D26]/80'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
                    <div className="flex items-center space-x-1 text-white/80 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#F27D26]" />
                      <span>
                        {pkg.durationDays} Days / {pkg.durationNights} Nights
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-[#D4B483] block uppercase font-bold tracking-wider">Starting</span>
                      <div className="flex items-baseline space-x-1">
                        {pkg.originalPrice && (
                          <span className="text-xs text-white/40 line-through">${pkg.originalPrice}</span>
                        )}
                        <span className="font-serif text-2xl font-bold text-[#F27D26]">${pkg.startingPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="flex items-center space-x-1 text-[#D4B483] font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
                        <span>
                          {pkg.destinationName}, {pkg.country}
                        </span>
                      </span>
                      <span className="flex items-center space-x-1 text-white font-bold">
                        <Star className="w-3.5 h-3.5 text-[#F27D26] fill-[#F27D26]" />
                        <span>
                          {pkg.rating} ({pkg.reviewCount})
                        </span>
                      </span>
                    </div>

                    <h3
                      onClick={() => onSelectPackage(pkg.id)}
                      className="font-serif text-xl font-bold text-white hover:text-[#F27D26] transition-colors cursor-pointer line-clamp-1"
                    >
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-[#F5F5F4]/70 mt-1 line-clamp-2 font-light">{pkg.subtitle}</p>

                    {/* Included highlights */}
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                      <div className="text-[10px] uppercase font-bold text-[#D4B483] tracking-widest">
                        Package Highlights Included:
                      </div>
                      <div className="space-y-1.5">
                        {pkg.included.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2 text-xs text-[#F5F5F4]/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F27D26] shrink-0" />
                            <span className="line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                    <button
                      onClick={() => onSelectPackage(pkg.id)}
                      className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all border border-white/10 cursor-pointer text-center"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => onBookPackage(pkg)}
                      className="w-full py-2.5 px-3 rounded-xl bg-[#F27D26] hover:bg-[#e06c19] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#F27D26]/20 cursor-pointer flex items-center justify-center space-x-1"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
