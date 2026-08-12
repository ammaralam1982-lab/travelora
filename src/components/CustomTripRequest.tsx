import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { CustomTripRequest } from '../types';

interface CustomTripRequestFormProps {
  onSubmitRequest: (req: Omit<CustomTripRequest, 'id' | 'status' | 'createdAt'>) => void;
}

export const CustomTripRequestForm: React.FC<CustomTripRequestFormProps> = ({
  onSubmitRequest,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: 'Dubai',
    startDate: '',
    durationDays: 7,
    travelersCount: 2,
    budgetPerPerson: 1500,
    hotelPreference: '5-Star Resort',
    activities: ['Sightseeing', 'Fine Dining'],
    specialNotes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitRequest(formData);
    setSubmitted(true);
  };

  return (
    <section id="custom-trip" className="py-20 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/5 p-8 sm:p-12 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#1E3A8A]/30 rounded-full blur-3xl pointer-events-none" />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-4"
            >
              <div className="w-16 h-16 bg-[#F27D26]/20 text-[#F27D26] rounded-full flex items-center justify-center mx-auto border border-[#F27D26]/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-white">
                Request Received Successfully!
              </h3>
              <p className="text-[#F5F5F4]/70 text-sm max-w-md mx-auto font-light">
                Thank you, <span className="text-[#D4B483] font-bold">{formData.name}</span>. A senior Travelora travel specialist will review your preferences for <span className="text-[#D4B483] font-bold">{formData.destination}</span> and contact you within 4 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider rounded-xl border border-white/10 cursor-pointer transition-all"
              >
                Submit Another Request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
                <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
                  Bespoke Journeys
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
                  Build Your Dream Trip
                </h2>
                <p className="text-[#F5F5F4]/70 text-xs sm:text-sm mt-1 font-light">
                  Looking for a custom itinerary not listed in our fixed packages? Let our travel experts design it for you.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. eleanor@example.com"
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Destination *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    placeholder="e.g. Dubai, Amalfi Coast, Japan"
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                    Budget per Person ($)
                  </label>
                  <input
                    type="number"
                    value={formData.budgetPerPerson}
                    onChange={(e) => setFormData({ ...formData, budgetPerPerson: Number(e.target.value) })}
                    className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-[#D4B483] block mb-1">
                  Special Requirements or Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.specialNotes}
                  onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                  placeholder="Tell us about special dietary needs, anniversary requests, flight preferences..."
                  className="w-full bg-white/5 text-sm text-white p-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold uppercase tracking-widest text-xs rounded-xl transition-all shadow-lg shadow-[#F27D26]/20 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Request My Custom Trip</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
