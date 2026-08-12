import React from 'react';
import { motion } from 'motion/react';
import { HOTELS } from '../data/travelData';
import { Building2, Star, MapPin, Check } from 'lucide-react';

export const HotelsSection: React.FC = () => {
  return (
    <section id="hotels" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              World-Class Accommodations
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              Luxury Hotels & Resorts
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm mt-1 max-w-xl font-light">
              Stay at iconic 5-star properties with sky infinity pools, overwater villas, and Michelin-star dining.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOTELS.map((hotel) => (
            <motion.div
              key={hotel.id}
              whileHover={{ y: -4 }}
              className="backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/50 transition-all flex flex-col justify-between shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-[#050B18]/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white flex items-center space-x-1 border border-white/10">
                  <Star className="w-3 h-3 text-[#F27D26] fill-[#F27D26]" />
                  <span>{hotel.guestRating}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-[#D4B483] font-bold flex items-center space-x-1 uppercase tracking-widest">
                    <MapPin className="w-3 h-3 text-[#F27D26]" />
                    <span>{hotel.location}</span>
                  </span>
                  <h3 className="font-serif font-bold text-lg text-white mt-1 line-clamp-1">
                    {hotel.name}
                  </h3>

                  <div className="flex flex-wrap gap-1 mt-3">
                    {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-white/80 border border-white/10"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#D4B483] uppercase font-bold block">From</span>
                    <span className="font-serif text-xl font-bold text-[#F27D26]">
                      ${hotel.pricePerNight}
                    </span>
                    <span className="text-[10px] text-white/60"> / night</span>
                  </div>

                  <button className="px-3 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-[#F27D26] rounded-xl text-xs font-bold cursor-pointer transition-all">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
