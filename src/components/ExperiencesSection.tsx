import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../data/travelData';
import { Sparkles, Clock, Star, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperiencesSection: React.FC = () => {
  return (
    <section id="experiences" className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-1">
            <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
              Unforgettable Adventures
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              Curated Excursions & Experiences
            </h2>
            <p className="text-[#F5F5F4]/70 text-sm mt-1 max-w-xl font-light">
              Elevate your vacation with private VIP activities led by expert local guides.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp) => (
            <motion.div
              key={exp.id}
              whileHover={{ y: -4 }}
              className="backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-[#F27D26]/50 transition-all flex flex-col justify-between shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#050B18]/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-[#D4B483] border border-white/10 uppercase tracking-wider">
                  {exp.category}
                </span>
                <span className="absolute top-3 right-3 bg-[#050B18]/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white flex items-center space-x-1 border border-white/10">
                  <Star className="w-3 h-3 text-[#F27D26] fill-[#F27D26]" />
                  <span>{exp.rating}</span>
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] text-white/60 font-semibold mb-1">
                    <span className="flex items-center space-x-1 text-[#D4B483]">
                      <MapPin className="w-3 h-3 text-[#F27D26]" />
                      <span>{exp.destination}, {exp.country}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-[#F27D26]" />
                      <span>{exp.duration}</span>
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-base text-white mt-1 line-clamp-1">
                    {exp.title}
                  </h3>

                  <div className="mt-3 space-y-1">
                    {exp.included.slice(0, 2).map((inc, i) => (
                      <div key={i} className="flex items-center space-x-1.5 text-[11px] text-white/80">
                        <CheckCircle2 className="w-3 h-3 text-[#F27D26] shrink-0" />
                        <span className="line-clamp-1">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#D4B483] uppercase font-bold block">Price</span>
                    <span className="font-serif text-xl font-bold text-[#F27D26]">
                      ${exp.price}
                    </span>
                    <span className="text-[10px] text-white/60"> / person</span>
                  </div>

                  <button className="px-3 py-2 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-[#F27D26]/20 cursor-pointer transition-all">
                    Book Now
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
