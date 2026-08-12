import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package } from '../types';
import { X, Check, ArrowRight, Star, Clock, MapPin } from 'lucide-react';

interface PackageCompareModalProps {
  packages: Package[];
  isOpen: boolean;
  onClose: () => void;
  onBookPackage: (pkg: Package) => void;
}

export const PackageCompareModal: React.FC<PackageCompareModalProps> = ({
  packages,
  isOpen,
  onClose,
  onBookPackage,
}) => {
  if (!isOpen || packages.length === 0) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-5xl bg-slate-900 text-white rounded-3xl border border-amber-500/30 shadow-2xl overflow-hidden my-6 p-6 space-y-6 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">
                Compare Travel Packages ({packages.length})
              </h2>
              <p className="text-xs text-slate-400">
                Side-by-side comparison of duration, hotel rating, inclusions, and prices.
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-full bg-slate-950 border border-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4"
              >
                <div>
                  <img
                    src={pkg.heroImage}
                    alt={pkg.title}
                    className="w-full h-40 object-cover rounded-xl mb-3"
                  />
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                    {pkg.destinationName}
                  </span>
                  <h3 className="font-serif font-bold text-lg text-white mt-1">
                    {pkg.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-xs border-t border-slate-900 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Starting Price:</span>
                      <span className="font-serif font-bold text-amber-400">${pkg.startingPrice}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Duration:</span>
                      <span className="font-semibold text-white">{pkg.durationDays} Days</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Hotel Rating:</span>
                      <span className="font-semibold text-amber-300">{pkg.hotelRating}-Star Luxury</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-400">Guest Review:</span>
                      <span className="font-semibold text-amber-400 flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-amber-400" />
                        <span>{pkg.rating} ({pkg.reviewCount})</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-900">
                    <span className="text-[10px] uppercase font-bold text-amber-400 block mb-2">
                      Key Inclusions:
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-300">
                      {pkg.included.slice(0, 4).map((inc, i) => (
                        <li key={i} className="flex items-center space-x-1.5">
                          <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                          <span className="line-clamp-1">{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onBookPackage(pkg);
                    onClose();
                  }}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Book This Package
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
