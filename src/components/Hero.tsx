import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Compass,
  Sparkles,
  ArrowRight,
  Star,
  ChevronRight,
  Building2,
} from 'lucide-react';

interface HeroProps {
  onSearchSubmit: (filter: {
    destination: string;
    travelType: string;
    travelers: number;
    dates: string;
  }) => void;
  onExploreClick: () => void;
  onPlanTripClick: () => void;
  onSelectPackage: (pkgId: string) => void;
}

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=85', // Dubai
  'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=2000&q=85', // Maldives
  'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2000&q=85', // Swiss Alps
  'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=2000&q=85', // Istanbul
];

export const Hero: React.FC<HeroProps> = ({
  onSearchSubmit,
  onExploreClick,
  onPlanTripClick,
  onSelectPackage,
}) => {
  const [currentBg, setCurrentBg] = useState(0);
  const [destination, setDestination] = useState('');
  const [travelType, setTravelType] = useState('All Types');
  const [travelers, setTravelers] = useState(2);
  const [travelDates, setTravelDates] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit({
      destination,
      travelType: travelType === 'All Types' ? '' : travelType,
      travelers,
      dates: travelDates,
    });
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden bg-slate-950 text-white">
      {/* Background Image Carousel with Parallax & Soft Blurs */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentBg}
            src={HERO_IMAGES[currentBg]}
            alt="Hero Destination"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Gradient Overlays for Luxury Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/40" />
        
        {/* Animated Moving Atmospheric Glow */}
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none"
        />
      </div>

      {/* Floating Destination Cards around the Hero */}
      <div className="hidden xl:block absolute top-28 right-12 z-20 w-72 pointer-events-auto">
        <motion.button
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          onClick={() => onSelectPackage('pkg-maldives-10d')}
          className="w-full p-3 bg-[#050B18]/80 backdrop-blur-xl rounded-2xl border border-white/10 text-left hover:border-[#F27D26]/50 transition-all shadow-2xl group cursor-pointer"
        >
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=200&q=80"
              alt="Maldives"
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483]">
                Trending Honeymoon
              </span>
              <h4 className="font-serif text-sm font-bold text-white group-hover:text-[#F27D26] transition-colors">
                Maldives Overwater Bliss
              </h4>
              <p className="text-xs text-[#F5F5F4]/80 font-semibold mt-0.5">
                From <span className="text-[#F27D26]">$1,899</span> • 10 Days
              </p>
            </div>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 }}
          onClick={() => onSelectPackage('pkg-dubai-7d')}
          className="w-full p-3 bg-[#050B18]/80 backdrop-blur-xl rounded-2xl border border-white/10 text-left hover:border-[#F27D26]/50 transition-all shadow-2xl mt-4 group cursor-pointer"
        >
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=200&q=80"
              alt="Dubai"
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F27D26]">
                31% OFF Flash Deal
              </span>
              <h4 className="font-serif text-sm font-bold text-white group-hover:text-[#F27D26] transition-colors">
                7 Days Magical Dubai
              </h4>
              <p className="text-xs text-[#F5F5F4]/80 font-semibold mt-0.5">
                From <span className="text-[#F27D26]">$899</span> <span className="line-through text-white/40 text-[10px]">$1,299</span>
              </p>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#D4B483] text-xs font-bold tracking-[0.2em] uppercase mb-5 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
            <span>Curated Luxury Travel & Tours</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight mb-6"
          >
            The World Is Waiting.<br />
            <span className="text-transparent" style={{ WebkitTextStroke: '1px #FFFFFF' }}>
              Let's Explore It.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#F5F5F4]/70 max-w-2xl font-light leading-relaxed"
          >
            Discover unforgettable destinations, carefully designed journeys and experiences made for the way you want to travel.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onExploreClick}
              className="bg-[#F27D26] hover:bg-[#e06c19] text-white px-8 py-3.5 rounded-xl font-bold uppercase text-xs tracking-widest transition-all shadow-lg shadow-[#F27D26]/20 flex items-center space-x-2 cursor-pointer active:scale-95"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Destinations</span>
            </button>

            <button
              onClick={onPlanTripClick}
              className="px-6 py-3.5 border border-[#F27D26] text-[#F27D26] hover:bg-[#F27D26] hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-2 backdrop-blur-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Plan My Trip with AI</span>
            </button>
          </motion.div>
        </div>

        {/* Hero Search Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl"
        >
          {/* Quick Category Navigation Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-5 border-b border-white/10 pb-4">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('destinations');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-[#F27D26] text-white border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Destinations</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('tours');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-[#F27D26] text-white border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <Compass className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Tours & Packages</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('hotels');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-[#F27D26] text-white border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <Building2 className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Hotels</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('experiences');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-[#F27D26] text-white border border-white/10 text-xs font-bold uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
              <span>Experiences</span>
            </button>
          </div>

          <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Where to go */}
            <div className="bg-[#050B18]/80 p-3 rounded-xl border border-white/10 focus-within:border-[#F27D26] transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] flex items-center space-x-1 mb-1">
                <MapPin className="w-3 h-3 text-[#F27D26]" />
                <span>Location</span>
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where to go?"
                className="w-full bg-transparent text-sm text-white focus:outline-none placeholder-white/40 font-medium"
              />
            </div>

            {/* Travel Dates */}
            <div className="bg-[#050B18]/80 p-3 rounded-xl border border-white/10 focus-within:border-[#F27D26] transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] flex items-center space-x-1 mb-1">
                <Calendar className="w-3 h-3 text-[#F27D26]" />
                <span>Travel Dates</span>
              </label>
              <input
                type="date"
                value={travelDates}
                onChange={(e) => setTravelDates(e.target.value)}
                className="w-full bg-transparent text-sm text-white focus:outline-none font-medium cursor-pointer"
              />
            </div>

            {/* Travelers */}
            <div className="bg-[#050B18]/80 p-3 rounded-xl border border-white/10 focus-within:border-[#F27D26] transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] flex items-center space-x-1 mb-1">
                <Users className="w-3 h-3 text-[#F27D26]" />
                <span>Travelers</span>
              </label>
              <select
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full bg-[#050B18] text-sm text-white focus:outline-none font-medium cursor-pointer"
              >
                <option value={1}>1 Solo Traveler</option>
                <option value={2}>2 Adults, 1 Room</option>
                <option value={4}>4 Travelers (Family)</option>
                <option value={6}>6+ Group Tour</option>
              </select>
            </div>

            {/* Travel Type */}
            <div className="bg-[#050B18]/80 p-3 rounded-xl border border-white/10 focus-within:border-[#F27D26] transition-colors">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] flex items-center space-x-1 mb-1">
                <Compass className="w-3 h-3 text-[#F27D26]" />
                <span>Experience</span>
              </label>
              <select
                value={travelType}
                onChange={(e) => setTravelType(e.target.value)}
                className="w-full bg-[#050B18] text-sm text-white focus:outline-none font-medium cursor-pointer"
              >
                <option value="All Types">All Experiences</option>
                <option value="Beach">Luxury Beach</option>
                <option value="Honeymoon">Luxury Honeymoon</option>
                <option value="Cultural">Cultural & History</option>
                <option value="Adventure">Alpine Adventure</option>
                <option value="Wellness">Wellness Retreat</option>
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold rounded-xl p-3 flex items-center justify-center space-x-2 transition-all shadow-lg shadow-[#F27D26]/20 cursor-pointer active:scale-95 uppercase text-xs tracking-widest"
            >
              <Search className="w-4 h-4" />
              <span>Search Packages</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
