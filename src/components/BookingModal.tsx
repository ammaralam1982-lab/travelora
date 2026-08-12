import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Package, Booking } from '../types';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Lock,
  Printer,
  Calendar,
  Users,
  Building2,
  Plane,
} from 'lucide-react';

interface BookingModalProps {
  pkg: Package | null;
  initialOptions?: any;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  pkg,
  initialOptions,
  onClose,
  onConfirmBooking,
}) => {
  if (!pkg) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Details & Contact, 2: Payment, 3: Confirmation
  const [travelDate, setTravelDate] = useState(initialOptions?.travelDate || '2026-09-15');
  const [travelersCount, setTravelersCount] = useState(initialOptions?.travelersCount || 2);
  const [roomType, setRoomType] = useState(initialOptions?.roomType || 'Deluxe Sea View Suite');
  const [customerName, setCustomerName] = useState('Alexander Wright');
  const [customerEmail, setCustomerEmail] = useState('alexander@example.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 234-5678');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('card');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const basePrice = pkg.startingPrice;
  const roomUpgrade = roomType.includes('Overwater') ? 250 : 0;
  const totalAmount = (basePrice + roomUpgrade) * travelersCount;

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const randomRef = `TRV-2026-${Math.floor(100000 + Math.random() * 900000)}`;

    const newBooking: Booking = {
      id: randomRef,
      packageId: pkg.id,
      packageTitle: pkg.title,
      destinationName: pkg.destinationName,
      heroImage: pkg.heroImage,
      travelDate,
      travelersCount,
      roomType,
      extras: ['VIP Airport Pickup', 'Daily Gourmet Breakfast'],
      totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      status: 'Confirmed',
      bookingDate: new Date().toLocaleDateString(),
      paymentMethod: paymentMethod === 'card' ? 'Credit Card (Stripe)' : 'PayPal',
    };

    setConfirmedBooking(newBooking);
    onConfirmBooking(newBooking);
    setStep(3);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#050B18]/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-[#050B18] text-white rounded-2xl border border-white/20 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-5 backdrop-blur-2xl bg-[#050B18]/90 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#F27D26] text-white font-bold rounded-xl">
                <Plane className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-light text-base text-white">
                  {step === 3 ? 'Booking Confirmed!' : 'Complete Your Booking'}
                </h3>
                <p className="text-[10px] text-[#D4B483] font-medium">{pkg.title}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white rounded-full bg-white/5 border border-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* Step 1: Traveler Details */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Package Rate</span>
                    <span className="text-lg font-serif font-bold text-amber-400 block">${basePrice} / person</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">Total Estimated</span>
                    <span className="text-xl font-serif font-bold text-white block">${totalAmount}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif font-bold text-sm text-white border-b border-slate-800 pb-2">
                    Primary Contact Information
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Mobile / WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold uppercase text-xs rounded-xl transition-all shadow-lg cursor-pointer"
                >
                  Proceed to Payment (${totalAmount})
                </button>
              </div>
            )}

            {/* Step 2: Payment Simulation */}
            {step === 2 && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-300">Amount Due Now:</span>
                  <span className="font-serif font-bold text-xl text-amber-400">${totalAmount}</span>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block">
                    Select Secure Payment Gateway
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Credit / Debit Card</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        paymentMethod === 'paypal'
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      <span>PayPal</span>
                    </button>
                  </div>

                  <div className="space-y-3 pt-2">
                    <input
                      type="text"
                      required
                      placeholder="Card Number (4242 •••• •••• 4242)"
                      defaultValue="4242 4242 4242 4242"
                      className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        defaultValue="12 / 28"
                        className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                      />
                      <input
                        type="password"
                        required
                        placeholder="CVC / CVV"
                        defaultValue="888"
                        className="w-full bg-slate-950 text-xs text-white p-3 rounded-xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[10px] text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>256-Bit SSL Encrypted & PCI-DSS Compliant Gateway</span>
                </div>

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-1/3 py-3 bg-slate-950 text-slate-300 hover:text-white font-semibold text-xs rounded-xl border border-slate-800 cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold uppercase text-xs rounded-xl shadow-xl shadow-amber-500/20 cursor-pointer"
                  >
                    Confirm & Pay ${totalAmount}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && confirmedBooking && (
              <div className="text-center space-y-6 py-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-[10px] text-emerald-400 uppercase font-bold tracking-widest block">
                    Booking Reference ID
                  </span>
                  <span className="font-serif text-3xl font-extrabold text-amber-400 block mt-0.5">
                    {confirmedBooking.id}
                  </span>
                </div>

                <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Guest Name:</span>
                    <span className="font-bold text-white">{confirmedBooking.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Travel Date:</span>
                    <span className="font-bold text-white">{confirmedBooking.travelDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Travelers:</span>
                    <span className="font-bold text-white">{confirmedBooking.travelersCount} Guests</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-900 pt-2">
                    <span className="text-slate-400">Total Paid:</span>
                    <span className="font-bold text-amber-400">${confirmedBooking.totalAmount}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-400">
                  A confirmation email and printable travel voucher have been sent to{' '}
                  <span className="text-amber-300 font-semibold">{confirmedBooking.customerEmail}</span>.
                </p>

                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-2.5 bg-slate-950 hover:bg-slate-800 text-amber-300 font-semibold text-xs rounded-xl border border-slate-800 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Voucher</span>
                  </button>

                  <button
                    onClick={onClose}
                    className="flex-1 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
