import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  X,
  Compass,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Heart,
  CheckCircle2,
  Printer,
  Bookmark,
  ArrowRight,
  ChevronLeft,
} from 'lucide-react';
import { GeneratedItinerary, AIPlannerInput } from '../types';

interface AITripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookCustomItinerary: (itinerary: GeneratedItinerary) => void;
}

export const AITripPlannerModal: React.FC<AITripPlannerModalProps> = ({
  isOpen,
  onClose,
  onBookCustomItinerary,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<AIPlannerInput>({
    destination: 'Dubai',
    startDate: '2026-10-01',
    durationDays: 7,
    travelGroup: 'Couple',
    budgetLevel: 'Luxury ($$$)',
    interests: ['Beaches', 'Luxury', 'Shopping', 'Food'],
  });

  const [loading, setLoading] = useState(false);
  const [itineraryResult, setItineraryResult] = useState<GeneratedItinerary | null>(null);

  const interestOptions = [
    'Beaches',
    'Adventure',
    'Shopping',
    'Food',
    'Culture',
    'Nature',
    'Luxury',
    'Photography',
    'Nightlife',
  ];

  const handleInterestToggle = (item: string) => {
    if (formData.interests.includes(item)) {
      setFormData({
        ...formData,
        interests: formData.interests.filter((i) => i !== item),
      });
    } else {
      setFormData({
        ...formData,
        interests: [...formData.interests, item],
      });
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/ai/planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('API response not ok');
      const data = await response.json();
      setItineraryResult(data);
      setStep(6);
    } catch (err) {
      console.error('AI Planner Fallback:', err);
      // Construct rich fallback itinerary locally
      const fallbackDays = Array.from({ length: Math.min(formData.durationDays || 5, 7) }, (_, i) => ({
        day: i + 1,
        theme: i === 0 ? 'Arrival & VIP Sunset Welcome Dinner' : i === 1 ? 'Iconic Sightseeing & Cultural Heritage' : i === 2 ? 'Exclusive Adventure & Local Artisanal Markets' : 'Luxe Relaxation & Departure',
        morning: `Private luxury tour of top monuments and scenic view points in ${formData.destination || 'your destination'}.`,
        afternoon: `Gourmet lunch at a top culinary venue followed by curated activities tailored for ${formData.interests.join(', ') || 'sightseeing'}.`,
        evening: `Sunset cruise or skyline cocktails followed by 5-star fine dining.`,
        diningRecommendation: `Michelin-rated fine dining or authentic regional restaurant in ${formData.destination || 'the city center'}.`,
      }));

      setItineraryResult({
        tripTitle: `${formData.durationDays}-Day Bespoke Journey to ${formData.destination}`,
        destination: formData.destination,
        durationDays: formData.durationDays,
        estimatedBudget: `${formData.budgetLevel} (~$${formData.durationDays * 300} - $${formData.durationDays * 500} total)`,
        recommendedHotels: ['The Royal Palace Hotel 5*', 'Boutique Overwater Sanctuary Resort'],
        dailyPlan: fallbackDays,
        insiderTips: [
          'Reserve private chauffeur transfers via Travelora Concierge.',
          'Schedule major heritage landmark visits early morning for exclusive photography.',
          'Pack comfortable luxury attire suitable for evening fine dining.',
        ],
        packingSuggestions: ['Smart casual evening attire', 'Universal power adaptor', 'Designer sunglasses & sun care'],
      });
      setStep(6);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-slate-900 text-white rounded-3xl border border-amber-500/30 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
                  <span>AI Bespoke Trip Planner</span>
                </h2>
                <p className="text-xs text-slate-400">
                  Custom day-by-day luxury itineraries powered by Travelora Intelligence
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 text-slate-400 hover:text-white rounded-full bg-slate-950 border border-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          {step <= 5 && (
            <div className="bg-slate-950 px-6 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Step {step} of 5</span>
              <div className="flex space-x-1.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className={`w-8 h-1.5 rounded-full transition-all ${
                      i <= step ? 'bg-amber-400' : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto flex-1">
            {/* Step 1: Destination */}
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Step 01
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    Where are you going?
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Select a popular luxury destination or type any custom city/country.
                  </p>
                </div>

                <div className="max-w-md mx-auto space-y-4">
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    placeholder="e.g. Dubai, Maldives, Paris, Switzerland..."
                    className="w-full bg-slate-950 text-base text-white p-4 rounded-2xl border border-slate-800 focus:border-amber-400 focus:outline-none font-medium text-center"
                  />

                  <div className="flex flex-wrap gap-2 justify-center pt-2">
                    {['Dubai', 'Maldives', 'Istanbul', 'Switzerland', 'Bali', 'Paris'].map((d) => (
                      <button
                        key={d}
                        onClick={() => setFormData({ ...formData, destination: d })}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer transition-all ${
                          formData.destination === d
                            ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Dates & Duration */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Step 02
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    When are you traveling?
                  </h3>
                </div>

                <div className="max-w-md mx-auto space-y-4">
                  <div>
                    <label className="text-xs text-amber-400 font-bold uppercase tracking-wider block mb-1">
                      Expected Departure Date
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full bg-slate-950 text-sm text-white p-3.5 rounded-2xl border border-slate-800 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-amber-400 font-bold uppercase tracking-wider block mb-1">
                      Trip Duration: <span className="text-white">{formData.durationDays} Days</span>
                    </label>
                    <input
                      type="range"
                      min={3}
                      max={14}
                      value={formData.durationDays}
                      onChange={(e) => setFormData({ ...formData, durationDays: Number(e.target.value) })}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                      <span>3 Days</span>
                      <span>7 Days</span>
                      <span>14 Days</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Travel Group */}
            {step === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Step 03
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    Who are you traveling with?
                  </h3>
                </div>

                <div className="max-w-lg mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(['Solo', 'Couple', 'Family', 'Friends', 'Business'] as const).map((group) => (
                    <button
                      key={group}
                      onClick={() => setFormData({ ...formData, travelGroup: group })}
                      className={`p-4 rounded-2xl border text-center transition-all cursor-pointer ${
                        formData.travelGroup === group
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <Users className="w-5 h-5 mx-auto mb-2 text-amber-400" />
                      <span className="text-sm font-semibold">{group}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Budget Level */}
            {step === 4 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Step 04
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    What's your preferred budget level?
                  </h3>
                </div>

                <div className="max-w-lg mx-auto space-y-3">
                  {[
                    { label: 'Budget ($)', desc: 'Smart value luxury 4-star stays & key tours' },
                    { label: 'Balanced ($$)', desc: 'Premium 5-star hotels, transfers & fine dining' },
                    { label: 'Luxury ($$$)', desc: 'Iconic resort suites, private guide & VIP experiences' },
                    { label: 'Ultra Luxury ($$$$)', desc: 'Overwater villas, private yacht charters & helicopter tours' },
                  ].map((tier) => (
                    <button
                      key={tier.label}
                      onClick={() => setFormData({ ...formData, budgetLevel: tier.label as any })}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        formData.budgetLevel === tier.label
                          ? 'bg-amber-500/20 border-amber-400 text-white font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <span className="text-sm font-serif font-bold text-amber-300 block">
                          {tier.label}
                        </span>
                        <span className="text-xs text-slate-400 font-light">{tier.desc}</span>
                      </div>
                      {formData.budgetLevel === tier.label && (
                        <CheckCircle2 className="w-5 h-5 text-amber-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Interests */}
            {step === 5 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="text-center max-w-md mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Step 05
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">
                    What do you enjoy?
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Select all that apply.</p>
                </div>

                <div className="max-w-xl mx-auto flex flex-wrap gap-2.5 justify-center">
                  {interestOptions.map((item) => {
                    const active = formData.interests.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => handleInterestToggle(item)}
                        className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                            : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 6: Generated Itinerary Result */}
            {step === 6 && itineraryResult && (
              <div className="space-y-8 animate-fadeIn">
                {/* Result Hero Banner */}
                <div className="p-6 bg-gradient-to-r from-amber-500/20 via-slate-950 to-slate-950 rounded-3xl border border-amber-500/40">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block">
                        Your Custom AI Itinerary
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                        {itineraryResult.tripTitle}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        Estimated Investment: <span className="text-amber-400 font-bold">{itineraryResult.estimatedBudget}</span>
                      </p>
                    </div>

                    <button
                      onClick={() => onBookCustomItinerary(itineraryResult)}
                      className="px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-2xl shadow-xl shadow-amber-500/20 cursor-pointer shrink-0"
                    >
                      Book This Custom Itinerary
                    </button>
                  </div>
                </div>

                {/* Recommended Hotels */}
                <div>
                  <h4 className="font-serif font-bold text-lg text-white mb-3">
                    Recommended Luxury Accommodations
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {itineraryResult.recommendedHotels.map((h, i) => (
                      <div
                        key={i}
                        className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center space-x-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="font-medium text-white">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Day-by-Day Detailed Plan */}
                <div>
                  <h4 className="font-serif font-bold text-lg text-white mb-4">
                    Day-by-Day Schedule
                  </h4>

                  <div className="space-y-4">
                    {itineraryResult.dailyPlan.map((day) => (
                      <div
                        key={day.day}
                        className="p-5 bg-slate-950 rounded-3xl border border-slate-800 space-y-3"
                      >
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                          <span className="px-3 py-1 bg-amber-500/20 text-amber-400 font-bold text-xs rounded-full border border-amber-500/30">
                            Day {day.day}: {day.theme}
                          </span>
                          <span className="text-[11px] text-amber-300/80 italic">
                            🍽️ {day.diningRecommendation}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 font-light">
                          <div className="bg-slate-900 p-3 rounded-2xl">
                            <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                              Morning
                            </span>
                            <p>{day.morning}</p>
                          </div>
                          <div className="bg-slate-900 p-3 rounded-2xl">
                            <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                              Afternoon
                            </span>
                            <p>{day.afternoon}</p>
                          </div>
                          <div className="bg-slate-900 p-3 rounded-2xl">
                            <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                              Evening
                            </span>
                            <p>{day.evening}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tips & Packing */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 bg-slate-950 rounded-3xl border border-slate-800 text-xs">
                  <div>
                    <h5 className="font-serif font-bold text-amber-400 mb-2">Insider Travel Tips</h5>
                    <ul className="space-y-1.5 text-slate-300">
                      {itineraryResult.insiderTips.map((tip, i) => (
                        <li key={i}>• {tip}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="font-serif font-bold text-amber-400 mb-2">Packing Suggestions</h5>
                    <ul className="space-y-1.5 text-slate-300">
                      {itineraryResult.packingSuggestions.map((pack, i) => (
                        <li key={i}>• {pack}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Controls Bottom */}
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            {step > 1 && step <= 5 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white text-xs font-semibold flex items-center space-x-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 && (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center space-x-1 shadow-md cursor-pointer ml-auto"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {step === 5 && (
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl shadow-amber-500/25 cursor-pointer ml-auto"
              >
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Generating Itinerary...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Itinerary</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
