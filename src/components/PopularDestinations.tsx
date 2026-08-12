import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DESTINATIONS } from '../data/travelData';
import { MapPin, ArrowRight, Star, ChevronRight, ChevronLeft } from 'lucide-react';

interface PopularDestinationsProps {
  onSelectDestination: (destinationName: string) => void;
}

export const PopularDestinations: React.FC<PopularDestinationsProps> = ({
  onSelectDestination,
}) => {
  const [scrollIndex, setScrollIndex] = useState(0);

  const handleNext = () => {
    setScrollIndex((prev) => (prev + 1) % DESTINATIONS.length);
  };

  const handlePrev = () => {
    setScrollIndex((prev) => (prev - 1 + DESTINATIONS.length) % DESTINATIONS.length);
  };

  return (
    <section id="destinations" className="py-20 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E3A8A]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              Handpicked For You
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
              Featured Destinations
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm sm:text-base mt-2 max-w-xl font-light">
              From turquoise island lagoons to historic capitals, explore hand-picked luxury travel hotspots across the globe.
            </p>
          </div>

          <div className="flex space-x-2 mt-6 md:mt-0">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/10 hover:border-[#F27D26] transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center cursor-pointer bg-white/10 hover:bg-[#F27D26] hover:border-[#F27D26] transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onSelectDestination(dest.name)}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/60 transition-all shadow-xl cursor-pointer"
            >
              {/* Image with zoom effect */}
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10" />

              {/* Badges top */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                <span className="px-2.5 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-wider text-[#D4B483] border border-white/10">
                  {dest.tagline}
                </span>
                <span className="flex items-center space-x-1 px-2 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-bold text-white">
                  <Star className="w-3 h-3 text-[#F27D26] fill-[#F27D26]" />
                  <span>{dest.rating}</span>
                </span>
              </div>

              {/* Content bottom */}
              <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-widest text-[#D4B483] mb-1 block">
                  {dest.country}
                </span>
                <h3 className="font-serif text-xl font-normal text-white group-hover:text-[#F27D26] transition-colors mb-1">
                  {dest.name}
                </h3>
                <div className="flex items-center justify-between text-xs opacity-80 mt-1">
                  <span>{dest.packageCount} Tours Available</span>
                  <span className="font-semibold text-[#D4B483]">From ${dest.startingPrice}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
