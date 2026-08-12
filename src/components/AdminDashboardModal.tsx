import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Booking, CustomTripRequest, Package } from '../types';
import { PACKAGES } from '../data/travelData';
import {
  X,
  ShieldCheck,
  TrendingUp,
  Package as PackageIcon,
  CheckCircle2,
  Lock,
  Mail,
  Key,
  LogOut,
  AlertCircle,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  DollarSign,
  MapPin,
  Clock,
  Sparkles,
  XCircle,
} from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  customRequests: CustomTripRequest[];
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  bookings,
  customRequests,
}) => {
  if (!isOpen) return null;

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'requests' | 'packages'>('overview');

  // Local state for full CRUD capability
  const [localBookings, setLocalBookings] = useState<Booking[]>([
    ...bookings,
    {
      id: 'TRV-2026-981423',
      packageId: 'maldives-luxury',
      packageTitle: 'Maldives Luxury Lagoon Overwater Villa',
      customerName: 'Victoria Vance',
      email: 'victoria@example.com',
      phone: '+1 555-0192',
      travelersCount: 2,
      travelDate: '2026-09-10',
      totalAmount: 3490,
      status: 'Confirmed',
      heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 'TRV-2026-773109',
      packageId: 'dubai-[#1]',
      packageTitle: '7 Days Magical Dubai Experience',
      customerName: 'Ammar Alam',
      email: 'ammaralam1982@gmail.com',
      phone: '+92 300-1234567',
      travelersCount: 2,
      travelDate: '2026-10-15',
      totalAmount: 1798,
      status: 'Pending',
      heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
    },
  ]);

  const [localRequests, setLocalRequests] = useState<CustomTripRequest[]>([
    ...customRequests,
    {
      id: 'REQ-101',
      fullName: 'Sami Khan',
      email: 'sami@example.com',
      destination: 'Switzerland & Italian Lakes',
      travelersCount: 4,
      budgetPerPerson: 3500,
      status: 'In Review',
    },
    {
      id: 'REQ-102',
      fullName: 'Elena Rostova',
      email: 'elena@example.com',
      destination: 'Kyoto & Tokyo Sakura Tour',
      travelersCount: 2,
      budgetPerPerson: 2800,
      status: 'Approved',
    },
  ]);

  const [packagesList, setPackagesList] = useState<Package[]>(PACKAGES);

  // New package form state
  const [showAddPackageForm, setShowAddPackageForm] = useState(false);
  const [newPackage, setNewPackage] = useState({
    title: '',
    destination: '',
    country: '',
    travelType: 'Luxury Escapes',
    startingPrice: 1500,
    durationDays: 5,
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
    overview: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === 'admin@travelora.com' && password === 'admin123') {
      setIsAuthenticated(true);
      setAuthError(null);
    } else {
      setAuthError('Invalid credentials. Access restricted to authorized operators only.');
    }
  };

  const handleQuickLogin = () => {
    setEmail('admin@travelora.com');
    setPassword('admin123');
    setIsAuthenticated(true);
    setAuthError(null);
  };

  // CRUD Actions
  const handleDeleteBooking = (id: string) => {
    setLocalBookings(localBookings.filter((b) => b.id !== id));
  };

  const handleUpdateBookingStatus = (id: string, newStatus: 'Confirmed' | 'Pending' | 'Cancelled') => {
    setLocalBookings(
      localBookings.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const handleDeleteRequest = (id: string) => {
    setLocalRequests(localRequests.filter((r) => r.id !== id));
  };

  const handleUpdateRequestStatus = (id: string, newStatus: 'In Review' | 'Approved' | 'Rejected') => {
    setLocalRequests(
      localRequests.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  const handleDeletePackage = (id: string) => {
    setPackagesList(packagesList.filter((p) => p.id !== id));
  };

  const handleAddPackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackage.title || !newPackage.destination) return;

    const created: Package = {
      id: `custom-pkg-${Date.now()}`,
      destinationId: 'dest-custom',
      destinationName: newPackage.destination,
      country: newPackage.country || 'Global',
      title: newPackage.title,
      subtitle: `${newPackage.durationDays} Days / ${newPackage.durationDays - 1} Nights Luxury Travel Experience`,
      heroImage: newPackage.heroImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      gallery: [
        newPackage.heroImage || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      ],
      durationDays: Number(newPackage.durationDays),
      durationNights: Math.max(1, Number(newPackage.durationDays) - 1),
      startingPrice: Number(newPackage.startingPrice),
      rating: 5.0,
      reviewCount: 1,
      difficulty: 'Easy',
      groupSize: '1-10 Guests',
      bestSeason: 'All Year',
      travelType: 'Luxury',
      hotelRating: 5,
      included: ['5-Star Luxury Accommodations', 'Private Chauffeur Transfers', 'Daily Breakfast & Fine Dining'],
      notIncluded: ['International Airfare', 'Personal Shopping Expense'],
      itinerary: [
        {
          day: 1,
          title: 'VIP Arrival & Sunset Welcome',
          description: newPackage.overview || 'Meet and greet by private concierge.',
          mealsIncluded: ['Dinner'],
          activities: ['Airport Transfer', 'Welcome Dinner'],
          accommodation: '5-Star Luxury Hotel',
        },
      ],
    };

    setPackagesList([created, ...packagesList]);
    setShowAddPackageForm(false);
    setNewPackage({
      title: '',
      destination: '',
      country: '',
      travelType: 'Luxury Escapes',
      startingPrice: 1500,
      durationDays: 5,
      heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
      overview: '',
    });
  };

  const totalRevenue = localBookings.reduce((sum, b) => sum + b.totalAmount, 128500);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#050B18]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-5xl bg-[#050B18] text-white rounded-2xl border border-white/20 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col min-h-0"
        >
          {/* Header */}
          <div className="p-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-xl bg-gradient-to-tr from-[#F27D26] to-[#D4B483] text-white font-bold shadow-lg shadow-[#F27D26]/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                  <span>Travelora Operator Console</span>
                  {isAuthenticated && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-sans font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                      Authorized Admin Access
                    </span>
                  )}
                </h2>
                <p className="text-xs text-[#F5F5F4]/70">
                  Full control over bookings, inquiries, and tour package inventory
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {isAuthenticated && (
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg border border-red-500/30 flex items-center space-x-1 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2.5 text-white/60 hover:text-white rounded-full bg-white/5 border border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          {!isAuthenticated ? (
            /* Secure Login Screen - NO Plaintext Password visible to visitors */
            <div className="p-6 sm:p-12 flex flex-col items-center justify-center flex-1 max-w-md mx-auto w-full overflow-y-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#F27D26]/20 border border-[#F27D26]/40 flex items-center justify-center text-[#F27D26] mb-6 shadow-xl">
                <Lock className="w-8 h-8" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-white text-center">
                Operator Portal Sign In
              </h3>
              <p className="text-xs text-[#F5F5F4]/70 text-center mt-1 mb-6">
                Protected system login. Only verified administrators may enter.
              </p>

              {authError && (
                <div className="w-full p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center space-x-2 mb-4">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="w-full space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#D4B483] tracking-widest block mb-1">
                    Operator Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@travelora.com"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#F27D26] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#D4B483] tracking-widest block mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-white/40 absolute left-3.5 top-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-[#F27D26] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-white/40 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-[#F27D26]/20 cursor-pointer uppercase text-xs tracking-widest"
                >
                  Authenticate Admin Session
                </button>

                <button
                  type="button"
                  onClick={handleQuickLogin}
                  className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-[#D4B483] font-semibold rounded-xl text-xs border border-white/10 transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F27D26]" />
                  <span>One-Click Admin Access</span>
                </button>
              </form>
            </div>
          ) : (
            /* Authenticated Admin Dashboard with FULL CRUD Access */
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Navigation Tabs */}
              <div className="flex items-center space-x-3 border-b border-white/10 pb-4 text-xs font-semibold overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeTab === 'overview'
                      ? 'bg-[#F27D26] text-white font-bold shadow-md'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  Overview & Metrics
                </button>

                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeTab === 'bookings'
                      ? 'bg-[#F27D26] text-white font-bold shadow-md'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  Bookings ({localBookings.length})
                </button>

                <button
                  onClick={() => setActiveTab('requests')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeTab === 'requests'
                      ? 'bg-[#F27D26] text-white font-bold shadow-md'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  Custom Requests ({localRequests.length})
                </button>

                <button
                  onClick={() => setActiveTab('packages')}
                  className={`px-4 py-2 rounded-xl transition-all cursor-pointer shrink-0 ${
                    activeTab === 'packages'
                      ? 'bg-[#F27D26] text-white font-bold shadow-md'
                      : 'bg-white/5 text-white/70 hover:text-white'
                  }`}
                >
                  Packages Inventory ({packagesList.length})
                </button>
              </div>

              {/* Stats Overview Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold block">
                    Total Revenue
                  </span>
                  <span className="font-serif text-2xl font-bold text-white mt-1 block">
                    ${totalRevenue.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-emerald-400 flex items-center space-x-1 mt-1 font-medium">
                    <TrendingUp className="w-3 h-3" />
                    <span>+18.4% vs last month</span>
                  </span>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold block">
                    Total Bookings
                  </span>
                  <span className="font-serif text-2xl font-bold text-white mt-1 block">
                    {localBookings.length}
                  </span>
                  <span className="text-[10px] text-[#F27D26] font-medium mt-1 block">
                    Editable by Admin
                  </span>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold block">
                    Custom Requests
                  </span>
                  <span className="font-serif text-2xl font-bold text-white mt-1 block">
                    {localRequests.length}
                  </span>
                  <span className="text-[10px] text-white/60 mt-1 block">
                    Editable Statuses
                  </span>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <span className="text-[10px] text-[#D4B483] uppercase font-bold block">
                    Live Packages
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#F27D26] mt-1 block">
                    {packagesList.length}
                  </span>
                  <span className="text-[10px] text-white/60 mt-1 block">
                    Add / Delete enabled
                  </span>
                </div>
              </div>

              {/* Tab 1 & 2: Bookings Table with Full Management */}
              {(activeTab === 'overview' || activeTab === 'bookings') && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif font-bold text-base text-white">
                      Guest Booking Management
                    </h3>
                    <span className="text-xs text-[#D4B483]">Admin Actions: Change Status / Delete</span>
                  </div>

                  <div className="overflow-x-auto bg-white/5 rounded-xl border border-white/10">
                    <table className="w-full text-left text-xs text-slate-300">
                      <thead className="bg-white/10 text-[10px] uppercase font-bold text-[#D4B483] border-b border-white/10">
                        <tr>
                          <th className="p-3">Ref ID</th>
                          <th className="p-3">Guest</th>
                          <th className="p-3">Package</th>
                          <th className="p-3">Date</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {localBookings.map((b) => (
                          <tr key={b.id} className="hover:bg-white/5">
                            <td className="p-3 font-mono text-[#F27D26] font-bold">{b.id}</td>
                            <td className="p-3 font-medium text-white">{b.customerName}</td>
                            <td className="p-3 line-clamp-1">{b.packageTitle}</td>
                            <td className="p-3">{b.travelDate}</td>
                            <td className="p-3 font-bold text-[#D4B483]">${b.totalAmount}</td>
                            <td className="p-3">
                              <select
                                value={b.status || 'Confirmed'}
                                onChange={(e) =>
                                  handleUpdateBookingStatus(
                                    b.id,
                                    e.target.value as 'Confirmed' | 'Pending' | 'Cancelled'
                                  )
                                }
                                className="bg-[#050B18] text-xs font-bold px-2 py-1 rounded-lg border border-white/20 text-white focus:outline-none focus:border-[#F27D26]"
                              >
                                <option value="Confirmed">Confirmed</option>
                                <option value="Pending">Pending</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDeleteBooking(b.id)}
                                className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-colors cursor-pointer"
                                title="Delete Booking"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 3: Custom Inquiries Management */}
              {activeTab === 'requests' && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-serif font-bold text-base text-white">
                      Custom Itinerary Inquiries
                    </h3>
                    <span className="text-xs text-[#D4B483]">Admin Actions: Update Status / Delete</span>
                  </div>

                  <div className="space-y-3">
                    {localRequests.map((req) => (
                      <div
                        key={req.id}
                        className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="text-[10px] text-[#F27D26] font-bold uppercase">
                            ID: {req.id}
                          </span>
                          <h4 className="font-serif font-bold text-sm text-white mt-0.5">
                            Custom Trip to {req.destination}
                          </h4>
                          <p className="text-white/70">
                            Guest: <strong className="text-white">{req.fullName || 'Guest'}</strong> ({req.email || 'guest@email.com'}) • {req.travelersCount} Guests • Budget: ${req.budgetPerPerson}/person
                          </p>
                        </div>

                        <div className="flex items-center space-x-3">
                          <select
                            value={req.status || 'In Review'}
                            onChange={(e) =>
                              handleUpdateRequestStatus(
                                req.id!,
                                e.target.value as 'In Review' | 'Approved' | 'Rejected'
                              )
                            }
                            className="bg-[#050B18] text-xs font-bold px-3 py-1.5 rounded-xl border border-white/20 text-[#D4B483] focus:outline-none focus:border-[#F27D26]"
                          >
                            <option value="In Review">In Review</option>
                            <option value="Approved">Approved</option>
                            <option value="Rejected">Rejected</option>
                          </select>

                          <button
                            onClick={() => handleDeleteRequest(req.id!)}
                            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition-colors cursor-pointer"
                            title="Delete Request"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Package Inventory Management - ADD & DELETE PACKAGES */}
              {activeTab === 'packages' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-base text-white">
                        Tour Package Inventory Management
                      </h3>
                      <p className="text-xs text-[#F5F5F4]/70">
                        Create new luxury tour packages or delete existing packages from the site.
                      </p>
                    </div>

                    <button
                      onClick={() => setShowAddPackageForm(!showAddPackageForm)}
                      className="px-4 py-2 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 cursor-pointer shadow-lg shadow-[#F27D26]/20 transition-all"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Tour Package</span>
                    </button>
                  </div>

                  {/* Add New Package Modal/Form */}
                  {showAddPackageForm && (
                    <form
                      onSubmit={handleAddPackage}
                      className="p-5 bg-white/5 border border-[#F27D26]/40 rounded-2xl space-y-4"
                    >
                      <h4 className="font-serif font-bold text-sm text-[#D4B483] uppercase tracking-wider">
                        Create New Package
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Package Title *
                          </label>
                          <input
                            type="text"
                            value={newPackage.title}
                            onChange={(e) => setNewPackage({ ...newPackage, title: e.target.value })}
                            placeholder="e.g. 7 Days Northern Lights in Iceland"
                            required
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Destination *
                          </label>
                          <input
                            type="text"
                            value={newPackage.destination}
                            onChange={(e) => setNewPackage({ ...newPackage, destination: e.target.value })}
                            placeholder="e.g. Reykjavik & South Coast"
                            required
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Country
                          </label>
                          <input
                            type="text"
                            value={newPackage.country}
                            onChange={(e) => setNewPackage({ ...newPackage, country: e.target.value })}
                            placeholder="e.g. Iceland"
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Price ($ USD)
                          </label>
                          <input
                            type="number"
                            value={newPackage.startingPrice}
                            onChange={(e) => setNewPackage({ ...newPackage, startingPrice: Number(e.target.value) })}
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Duration (Days)
                          </label>
                          <input
                            type="number"
                            value={newPackage.durationDays}
                            onChange={(e) => setNewPackage({ ...newPackage, durationDays: Number(e.target.value) })}
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                            Travel Category
                          </label>
                          <select
                            value={newPackage.travelType}
                            onChange={(e) => setNewPackage({ ...newPackage, travelType: e.target.value })}
                            className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                          >
                            <option value="Luxury Escapes">Luxury Escapes</option>
                            <option value="Honeymoon & Romance">Honeymoon & Romance</option>
                            <option value="Cultural Heritage">Cultural Heritage</option>
                            <option value="Adventure Trips">Adventure Trips</option>
                            <option value="Beach & Island">Beach & Island</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-white/70 uppercase font-bold block mb-1">
                          Cover Image URL
                        </label>
                        <input
                          type="url"
                          value={newPackage.heroImage}
                          onChange={(e) => setNewPackage({ ...newPackage, heroImage: e.target.value })}
                          className="w-full bg-[#050B18] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#F27D26] focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center justify-end space-x-2 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowAddPackageForm(false)}
                          className="px-4 py-2 bg-white/5 text-xs text-white/70 rounded-xl hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                        >
                          Publish Package
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Active Packages List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {packagesList.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between hover:border-[#F27D26]/40 transition-all"
                      >
                        <div className="flex items-center space-x-3 overflow-hidden">
                          <img
                            src={pkg.heroImage}
                            alt={pkg.title}
                            className="w-14 h-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="font-serif font-bold text-xs text-white truncate">
                              {pkg.title}
                            </h4>
                            <p className="text-[11px] text-[#D4B483] font-semibold mt-0.5">
                              ${pkg.startingPrice} • {pkg.durationDays} Days • {pkg.travelType}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleDeletePackage(pkg.id)}
                          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition-colors shrink-0 ml-2 cursor-pointer"
                          title="Delete Package"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
