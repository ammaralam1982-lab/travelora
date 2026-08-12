import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRAVEL_GUIDES } from '../data/travelData';
import { TravelGuide } from '../types';
import { BookOpen, Clock, User, X, ArrowRight } from 'lucide-react';

export const TravelInspiration: React.FC = () => {
  const [selectedGuide, setSelectedGuide] = useState<TravelGuide | null>(null);

  return (
    <section id="guides" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              Editorial Journal
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              Travel Inspiration & Guides
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm mt-1 max-w-xl font-light">
              Curated stories, regional secrets, and expert packing recommendations for luxury explorers.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAVEL_GUIDES.map((guide) => (
            <motion.div
              key={guide.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedGuide(guide)}
              className="backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/50 transition-all shadow-xl flex flex-col justify-between group cursor-pointer"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={guide.coverImage}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#050B18]/80 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-bold text-[#D4B483] border border-white/10 uppercase tracking-wider">
                  {guide.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 text-[10px] text-white/60 font-semibold mb-2">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-[#F27D26]" />
                      <span>{guide.readTime}</span>
                    </span>
                    <span>•</span>
                    <span>{guide.publishDate}</span>
                  </div>

                  <h3 className="font-serif font-bold text-lg text-white group-hover:text-[#F27D26] transition-colors line-clamp-2">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#F5F5F4]/70 mt-2 line-clamp-3 font-light">
                    {guide.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-[#D4B483] flex items-center space-x-1">
                    <User className="w-3 h-3 text-[#F27D26]" />
                    <span>{guide.author}</span>
                  </span>

                  <span className="text-[#F27D26] text-xs font-bold uppercase tracking-wider flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      <AnimatePresence>
        {selectedGuide && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl overflow-hidden my-8 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedGuide(null)}
                className="absolute top-4 right-4 p-2 bg-slate-950 text-slate-400 hover:text-white rounded-full border border-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-300 font-bold text-xs rounded-full border border-amber-500/30 uppercase tracking-wider">
                  {selectedGuide.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                  {selectedGuide.title}
                </h2>
                <div className="flex items-center space-x-4 text-xs text-slate-400 font-medium border-b border-slate-800 pb-4">
                  <span>By {selectedGuide.author}</span>
                  <span>•</span>
                  <span>{selectedGuide.readTime}</span>
                  <span>•</span>
                  <span>{selectedGuide.publishDate}</span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden h-64">
                <img
                  src={selectedGuide.coverImage}
                  alt={selectedGuide.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed font-light">
                {selectedGuide.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
