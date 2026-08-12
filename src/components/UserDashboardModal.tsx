import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking, Package, CustomTripRequest } from '../types';
import { PACKAGES } from '../data/travelData';
import {
  X,
  User,
  Heart,
  Calendar,
  FileText,
  Clock,
  Printer,
  Sparkles,
  MapPin,
  CheckCircle2,
  Trash2,
  ExternalLink,
} from 'lucide-react';

interface UserDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  wishlistIds: string[];
  onToggleWishlist: (pkgId: string) => void;
  customRequests: CustomTripRequest[];
  onSelectPackage: (pkgId: string) => void;
  initialTab?: 'bookings' | 'wishlist' | 'requests';
}

export const UserDashboardModal: React.FC<UserDashboardModalProps> = ({
  isOpen,
  onClose,
  bookings,
  wishlistIds,
  onToggleWishlist,
  customRequests,
  onSelectPackage,
  initialTab = 'bookings',
}) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'wishlist' | 'requests'>(initialTab);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  if (!isOpen) return null;

  const wishlistedPackages = PACKAGES.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#050B18]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl bg-[#050B18] text-white rounded-2xl border border-white/20 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col min-h-0"
        >
          {/* Header */}
          <div className="p-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-white">Guest Travel Account</h2>
                <p className="text-xs text-[#F5F5F4]/70">Manage bookings, saved itineraries & custom requests</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 text-white/60 hover:text-white rounded-full bg-white/5 border border-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="px-6 py-3 bg-white/5 border-b border-white/10 flex items-center space-x-3 text-xs font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`py-2 px-4 rounded-xl transition-all cursor-pointer flex items-center space-x-2 shrink-0 ${
                activeTab === 'bookings'
                  ? 'bg-[#F27D26] text-white font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>My Bookings ({bookings.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('wishlist')}
              className={`py-2 px-4 rounded-xl transition-all cursor-pointer flex items-center space-x-2 shrink-0 ${
                activeTab === 'wishlist'
                  ? 'bg-[#F27D26] text-white font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>Saved Wishlist ({wishlistIds.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('requests')}
              className={`py-2 px-4 rounded-xl transition-all cursor-pointer flex items-center space-x-2 shrink-0 ${
                activeTab === 'requests'
                  ? 'bg-[#F27D26] text-white font-bold shadow-md'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Custom Requests ({customRequests.length})</span>
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4">
            {/* My Bookings */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <div className="text-center py-16 text-white/60 text-xs bg-white/5 rounded-xl border border-white/10 p-6">
                    <Calendar className="w-12 h-12 mx-auto mb-3 text-[#D4B483]" />
                    <p className="font-serif text-lg text-white font-bold">No active travel bookings yet</p>
                    <p className="mt-1 max-w-sm mx-auto text-white/60">
                      Explore our featured destinations or use our AI Trip Planner to create your bespoke itinerary.
                    </p>
                  </div>
                ) : (
                  bookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-5 bg-white/5 rounded-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 hover:border-[#F27D26]/40 transition-all shadow-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <img
                          src={b.heroImage}
                          alt={b.packageTitle}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <span className="text-[10px] text-[#F27D26] font-bold uppercase tracking-wider block">
                            REF: {b.id} • {b.status}
                          </span>
                          <h4 className="font-serif font-bold text-base text-white mt-0.5">
                            {b.packageTitle}
                          </h4>
                          <span className="text-xs text-[#F5F5F4]/70 block mt-1">
                            Travel Date: <strong className="text-white">{b.travelDate}</strong> • {b.travelersCount} Guests
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0">
                        <span className="font-serif font-bold text-xl text-[#D4B483]">
                          ${b.totalAmount}
                        </span>
                        <button
                          onClick={() => window.print()}
                          className="px-3.5 py-1.5 bg-[#F27D26] hover:bg-[#e06c19] text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 cursor-pointer transition-all shadow-sm"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print Voucher</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlistedPackages.length === 0 ? (
                  <div className="col-span-2 text-center py-16 text-white/60 text-xs bg-white/5 rounded-xl border border-white/10 p-6">
                    <Heart className="w-12 h-12 mx-auto mb-3 text-[#F27D26]" />
                    <p className="font-serif text-lg text-white font-bold">Your Saved Wishlist is Empty</p>
                    <p className="mt-1 max-w-sm mx-auto text-white/60">
                      Click the heart icon on any luxury tour package to save it to your wishlist for later.
                    </p>
                  </div>
                ) : (
                  wishlistedPackages.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between hover:border-[#F27D26]/40 transition-all shadow-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={p.heroImage}
                          alt={p.title}
                          className="w-14 h-14 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <h4 className="font-serif font-bold text-sm text-white line-clamp-1">
                            {p.title}
                          </h4>
                          <span className="text-xs text-[#D4B483] font-semibold block mt-0.5">
                            From ${p.startingPrice} • {p.durationDays} Days
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={() => {
                            onSelectPackage(p.id);
                            onClose();
                          }}
                          className="px-3 py-1.5 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs rounded-xl cursor-pointer transition-all flex items-center space-x-1"
                        >
                          <span>View</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => onToggleWishlist(p.id)}
                          className="p-2 text-white/40 hover:text-red-400 hover:bg-white/10 rounded-xl cursor-pointer transition-colors"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Custom Requests */}
            {activeTab === 'requests' && (
              <div className="space-y-3">
                {customRequests.length === 0 ? (
                  <div className="text-center py-16 text-white/60 text-xs bg-white/5 rounded-xl border border-white/10 p-6">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 text-[#D4B483]" />
                    <p className="font-serif text-lg text-white font-bold">No Custom Trip Inquiries</p>
                    <p className="mt-1 max-w-sm mx-auto text-white/60">
                      Want a custom itinerary tailored specifically for you? Submit a request using our Custom Trip form.
                    </p>
                  </div>
                ) : (
                  customRequests.map((req, i) => (
                    <div
                      key={i}
                      className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="text-[10px] text-[#F27D26] font-bold uppercase tracking-wider block">
                          Status: {req.status}
                        </span>
                        <h4 className="font-serif font-bold text-sm text-white mt-0.5">
                          Custom Journey to {req.destination}
                        </h4>
                        <span className="text-[#F5F5F4]/70 block mt-0.5">
                          {req.travelersCount} Travelers • Budget: ${req.budgetPerPerson}/person
                        </span>
                      </div>
                      <span className="px-3 py-1 bg-[#F27D26]/20 text-[#D4B483] font-bold rounded-full border border-[#F27D26]/30">
                        In Review
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
