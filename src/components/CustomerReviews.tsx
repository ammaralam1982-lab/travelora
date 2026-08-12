import React from 'react';
import { motion } from 'motion/react';
import { REVIEWS } from '../data/travelData';
import { Star, Quote, CheckCircle, ShieldCheck, Headphones, HeartHandshake } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  return (
    <section className="py-20 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1">
          <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
            Verified Customer Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
            Loved by 50,000+ Global Travelers
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm mt-1 font-light">
            Read real feedback from guests who booked their luxury honeymoons, family escapes, and expeditions with Travelora.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <motion.div
              key={rev.id}
              whileHover={{ y: -4 }}
              className="backdrop-blur-xl bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-[#F27D26]/50 transition-all shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-[#F27D26]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F27D26]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#D4B483]/30" />
                </div>

                <p className="text-xs text-[#F5F5F4]/80 italic leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center space-x-3">
                <img
                  src={rev.customerAvatar}
                  alt={rev.customerName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#D4B483]/40"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">
                    {rev.customerName}
                  </h4>
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold tracking-wider block">
                    {rev.customerCountry} • {rev.packageName}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TrustSafetySection: React.FC = () => {
  const stats = [
    { label: '50K+ Travelers', value: '50,000+', desc: 'Happy global guests' },
    { label: '120+ Destinations', value: '120+', desc: 'Countries & territories' },
    { label: '500+ Experiences', value: '500+', desc: 'Curated VIP excursions' },
    { label: '4.9/5 Rating', value: '4.9/5', desc: 'Average guest review score' },
  ];

  return (
    <section className="py-16 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((st, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-6 backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10"
            >
              <span className="font-serif text-3xl sm:text-4xl font-light text-[#F27D26] block">
                {st.value}
              </span>
              <span className="text-xs font-bold uppercase text-white tracking-widest mt-1 block">
                {st.label}
              </span>
              <span className="text-[10px] text-[#D4B483] font-light mt-0.5 block">
                {st.desc}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Badges Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
          <div className="flex items-center space-x-3 p-4 backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10">
            <ShieldCheck className="w-6 h-6 text-[#F27D26] shrink-0" />
            <div>
              <h5 className="font-bold text-white">Verified Travel Partners</h5>
              <p className="text-[10px] text-[#F5F5F4]/60">Strict quality audit standards</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10">
            <CheckCircle className="w-6 h-6 text-[#D4B483] shrink-0" />
            <div>
              <h5 className="font-bold text-white">Flexible Cancellation</h5>
              <p className="text-[10px] text-[#F5F5F4]/60">Cancel up to 7 days prior</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10">
            <Headphones className="w-6 h-6 text-[#F27D26] shrink-0" />
            <div>
              <h5 className="font-bold text-white">24/7 VIP Concierge Support</h5>
              <p className="text-[10px] text-[#F5F5F4]/60">Dedicated phone & WhatsApp</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 backdrop-blur-xl bg-white/5 rounded-2xl border border-white/10">
            <HeartHandshake className="w-6 h-6 text-[#D4B483] shrink-0" />
            <div>
              <h5 className="font-bold text-white">Best Price Guarantee</h5>
              <p className="text-[10px] text-[#F5F5F4]/60">Direct rates without middleman</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
