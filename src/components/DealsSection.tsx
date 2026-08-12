import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Clock, ArrowRight, Tag } from 'lucide-react';
import { PACKAGES } from '../data/travelData';
import { Package } from '../types';

interface DealsSectionProps {
  onSelectPackage: (pkgId: string) => void;
  onBookPackage: (pkg: Package) => void;
}

export const DealsSection: React.FC<DealsSectionProps> = ({
  onSelectPackage,
  onBookPackage,
}) => {
  const dealPackages = PACKAGES.filter((p) => p.isDeal);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 28,
    minutes: 42,
    seconds: 15,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="deals" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Countdown */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 backdrop-blur-xl bg-white/5 p-8 rounded-2xl border border-white/10">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              Limited-Time Special Offers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              Exclusive Travel Deals
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm mt-1 font-light">
              Save up to 35% on hand-crafted luxury packages before availability runs out.
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="mt-6 md:mt-0 flex items-center space-x-3 bg-[#050B18]/80 px-5 py-3 rounded-xl border border-white/10">
            <span className="text-xs text-[#D4B483] uppercase font-bold tracking-widest mr-1">
              Deals End In:
            </span>
            <div className="flex items-center space-x-2 font-mono text-base font-bold text-[#F27D26]">
              <div className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                {String(timeLeft.hours).padStart(2, '0')}h
              </div>
              <span>:</span>
              <div className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                {String(timeLeft.minutes).padStart(2, '0')}m
              </div>
              <span>:</span>
              <div className="bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                {String(timeLeft.seconds).padStart(2, '0')}s
              </div>
            </div>
          </div>
        </div>

        {/* Deals Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dealPackages.map((pkg) => (
            <motion.div
              key={pkg.id}
              whileHover={{ y: -4 }}
              className="backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/50 transition-all flex flex-col justify-between shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={pkg.heroImage}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-transparent to-transparent" />

                <span className="absolute top-3 left-3 bg-[#F27D26] text-white font-bold text-[10px] px-3 py-1 rounded-lg uppercase tracking-wider flex items-center space-x-1 shadow-lg">
                  <Tag className="w-3 h-3" />
                  <span>{pkg.discountPercent}% OFF</span>
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold tracking-widest">
                    {pkg.destinationName} • {pkg.durationDays} Days
                  </span>
                  <h3 className="font-serif font-bold text-base text-white mt-1 line-clamp-1">
                    {pkg.title}
                  </h3>

                  <div className="mt-4 flex items-baseline space-x-2">
                    <span className="text-xs text-white/40 line-through">
                      ${pkg.originalPrice}
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#F27D26]">
                      ${pkg.startingPrice}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onBookPackage(pkg)}
                  className="w-full mt-5 py-2.5 px-4 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-[#F27D26]/20 flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Grab This Deal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
