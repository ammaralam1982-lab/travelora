import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package } from '../types';
import { REVIEWS } from '../data/travelData';
import {
  X,
  Clock,
  MapPin,
  Star,
  Users,
  Calendar,
  CheckCircle2,
  XCircle,
  Building2,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Share2,
  Heart,
  ArrowRight,
  Plane,
} from 'lucide-react';

interface PackageDetailModalProps {
  pkg: Package | null;
  onClose: () => void;
  onBookPackage: (pkg: Package, selectedOptions?: any) => void;
  isWishlisted: boolean;
  onToggleWishlist: (pkgId: string) => void;
  onOpenAssistantWithContext: (pkg: Package) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  onClose,
  onBookPackage,
  isWishlisted,
  onToggleWishlist,
  onOpenAssistantWithContext,
}) => {
  if (!pkg) return null;

  const [activeImage, setActiveImage] = useState(pkg.heroImage);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [selectedTravelers, setSelectedTravelers] = useState(2);
  const [selectedDate, setSelectedDate] = useState('2026-09-15');
  const [selectedRoom, setSelectedRoom] = useState('Deluxe Sea View Suite');
  const [extras, setExtras] = useState({
    vipTransfer: true,
    travelInsurance: false,
    romanticDinner: true,
  });

  const basePrice = pkg.startingPrice;
  const roomUpgrade = selectedRoom.includes('Overwater') || selectedRoom.includes('Luxury') ? 250 : 0;
  const extrasTotal =
    (extras.vipTransfer ? 80 : 0) +
    (extras.travelInsurance ? 45 : 0) +
    (extras.romanticDinner ? 120 : 0);

  const totalPrice = (basePrice + roomUpgrade) * selectedTravelers + extrasTotal;

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      `Hi Travelora, I am interested in the "${pkg.title}" package (${pkg.durationDays} Days, $${pkg.startingPrice}). Can you assist me with available dates?`
    );
    window.open(`https://wa.me/15551234567?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-6xl bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-30 p-3 bg-slate-950/80 hover:bg-slate-950 text-slate-300 hover:text-white rounded-full backdrop-blur-md border border-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Gallery */}
          <div className="relative h-72 sm:h-96 shrink-0 bg-slate-950">
            <img src={activeImage} alt={pkg.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-amber-300 font-bold text-xs border border-amber-500/30">
                {pkg.travelType}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md text-amber-400 font-bold text-xs border border-amber-500/40">
                {pkg.durationDays} Days / {pkg.durationNights} Nights
              </span>
            </div>

            {/* Title & Location Banner */}
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <div className="flex items-center space-x-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>
                  {pkg.destinationName}, {pkg.country}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-white max-w-3xl">
                {pkg.title}
              </h1>
            </div>

            {/* Gallery Thumbnail Selector */}
            {pkg.gallery && pkg.gallery.length > 0 && (
              <div className="absolute bottom-4 right-6 z-20 hidden sm:flex space-x-2">
                {pkg.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === img ? 'border-amber-400 scale-105' : 'border-slate-800 opacity-70'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Modal Content Scroll Area */}
          <div className="overflow-y-auto p-6 sm:p-8 flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Itinerary, Included/Not Included, Reviews */}
            <div className="lg:col-span-2 space-y-8">
              {/* Key Quick Info Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-center">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Duration</span>
                  <span className="text-sm font-semibold text-white">{pkg.durationDays} Days</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Group Size</span>
                  <span className="text-sm font-semibold text-white">{pkg.groupSize}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Best Season</span>
                  <span className="text-sm font-semibold text-white">{pkg.bestSeason}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Hotel Tier</span>
                  <span className="text-sm font-semibold text-amber-400">{pkg.hotelRating}-Star Luxury</span>
                </div>
              </div>

              {/* Overview */}
              <div>
                <h3 className="font-serif text-xl font-bold text-white mb-2">Trip Overview</h3>
                <p className="text-slate-300 text-sm leading-relaxed font-light">{pkg.subtitle}</p>
              </div>

              {/* Day-by-Day Itinerary Timeline */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-xl font-bold text-white">Day-by-Day Itinerary</h3>
                  <span className="text-xs text-amber-400 font-semibold">
                    {pkg.itinerary.length} Days Detailed Program
                  </span>
                </div>

                <div className="space-y-3">
                  {pkg.itinerary.map((day) => {
                    const isOpen = expandedDay === day.day;
                    return (
                      <div
                        key={day.day}
                        className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => setExpandedDay(isOpen ? null : day.day)}
                          className="w-full p-4 text-left flex items-center justify-between hover:bg-slate-900 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center border border-amber-500/30">
                              D{day.day}
                            </span>
                            <span className="font-serif font-bold text-sm text-white">
                              {day.title}
                            </span>
                          </div>
                          {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </button>

                        {isOpen && (
                          <div className="p-4 pt-0 border-t border-slate-900 text-xs text-slate-300 space-y-3">
                            <p className="leading-relaxed font-light mt-2">{day.description}</p>
                            
                            <div className="flex flex-wrap gap-2 pt-2">
                              {day.mealsIncluded && (
                                <span className="px-2.5 py-1 bg-slate-900 rounded-lg text-[10px] text-amber-300 border border-slate-800">
                                  🍽️ Meals: {day.mealsIncluded.join(', ')}
                                </span>
                              )}
                              {day.accommodation && (
                                <span className="px-2.5 py-1 bg-slate-900 rounded-lg text-[10px] text-slate-300 border border-slate-800">
                                  🏨 {day.accommodation}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* What's Included vs Not Included */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 bg-slate-950 rounded-3xl border border-slate-800">
                <div>
                  <h4 className="font-serif font-bold text-emerald-400 text-sm mb-3 flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>What is Included:</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300">
                    {pkg.included.map((inc, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-slate-400 text-sm mb-3 flex items-center space-x-2">
                    <XCircle className="w-4 h-4 text-slate-500" />
                    <span>Not Included:</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-400">
                    {pkg.notIncluded.map((exc, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <XCircle className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* AI Concierge Help Button */}
              <div className="p-4 bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-950 rounded-2xl border border-amber-500/30 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-sm text-amber-300">
                    Have questions about this package?
                  </h4>
                  <p className="text-xs text-slate-400">Ask Travelora AI Concierge for instant customization & advice.</p>
                </div>
                <button
                  onClick={() => onOpenAssistantWithContext(pkg)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase rounded-xl transition-all shadow-md cursor-pointer shrink-0"
                >
                  Ask AI Assistant
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Booking Widget */}
            <div className="space-y-6">
              <div className="bg-slate-950 p-6 rounded-3xl border border-amber-500/30 shadow-xl space-y-5 sticky top-4">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-semibold">Total Price Estimate</span>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <span className="font-serif text-3xl font-bold text-amber-400">${totalPrice}</span>
                    <span className="text-xs text-slate-400">for {selectedTravelers} Traveler(s)</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-800">
                  {/* Travel Date */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Select Departure Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-slate-900 text-sm text-white p-2.5 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  {/* Travelers Count */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Number of Guests
                    </label>
                    <div className="flex items-center justify-between bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                      <span className="text-xs font-semibold text-slate-200">Travelers</span>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => setSelectedTravelers(Math.max(1, selectedTravelers - 1))}
                          className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold text-sm cursor-pointer hover:bg-slate-700"
                        >
                          -
                        </button>
                        <span className="text-sm font-bold text-amber-400">{selectedTravelers}</span>
                        <button
                          onClick={() => setSelectedTravelers(selectedTravelers + 1)}
                          className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold text-sm cursor-pointer hover:bg-slate-700"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Room Selection */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Accommodation Tier
                    </label>
                    <select
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full bg-slate-900 text-sm text-white p-2.5 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none cursor-pointer"
                    >
                      <option value="Deluxe Sea View Suite">Deluxe Sea View Suite (Standard)</option>
                      <option value="Luxury Overwater Pool Villa">Luxury Overwater Pool Villa (+$250/pp)</option>
                    </select>
                  </div>

                  {/* Add-on Extras */}
                  <div className="pt-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-2">
                      Optional Upgrades & Add-ons
                    </label>
                    <div className="space-y-2 text-xs">
                      <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={extras.vipTransfer}
                            onChange={(e) => setExtras({ ...extras, vipTransfer: e.target.checked })}
                            className="rounded text-amber-500 focus:ring-0"
                          />
                          <span>VIP Airport Chauffeur</span>
                        </div>
                        <span className="text-amber-400 font-semibold">+$80</span>
                      </label>

                      <label className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={extras.travelInsurance}
                            onChange={(e) => setExtras({ ...extras, travelInsurance: e.target.checked })}
                            className="rounded text-amber-500 focus:ring-0"
                          />
                          <span>Comprehensive Travel Cover</span>
                        </div>
                        <span className="text-amber-400 font-semibold">+$45</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Primary Booking Action */}
                <button
                  onClick={() =>
                    onBookPackage(pkg, {
                      travelDate: selectedDate,
                      travelersCount: selectedTravelers,
                      roomType: selectedRoom,
                      extras,
                      totalPrice,
                    })
                  }
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold uppercase tracking-wider text-xs rounded-2xl transition-all shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2 cursor-pointer active:scale-95"
                >
                  <Plane className="w-4 h-4" />
                  <span>Book This Trip Now</span>
                </button>

                {/* Secondary WhatsApp Chat Button */}
                <button
                  onClick={handleWhatsAppChat}
                  className="w-full py-2.5 px-4 bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat About This Trip on WhatsApp</span>
                </button>

                <div className="pt-2 text-center text-[10px] text-slate-500 space-y-1">
                  <p className="flex items-center justify-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Free Cancellation up to 7 days before departure</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
