import React, { useState } from 'react';
import { Compass, Send, ShieldCheck, Heart, MapPin, Mail, Phone, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Newsletter Signup Banner */}
        <div className="backdrop-blur-xl bg-white/5 p-8 sm:p-12 rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#F27D26] block">
              Exclusive Travel Privilege
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-white mt-1">
              Join the Travelora Private Club
            </h3>
            <p className="text-xs text-[#F5F5F4]/70 mt-1 font-light">
              Receive secret unlisted luxury deals, early seasonal drop access, and private invitation discounts.
            </p>
          </div>

          {subscribed ? (
            <div className="px-6 py-3 bg-[#F27D26]/20 text-[#F27D26] rounded-xl border border-[#F27D26]/30 text-xs font-bold">
              ✓ Welcome! Check your inbox for your 10% VIP discount code.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="w-full md:w-auto flex items-center space-x-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="bg-white/5 text-xs text-white px-4 py-3 rounded-xl border border-white/10 focus:border-[#F27D26] focus:outline-none w-full md:w-64"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-[#F5F5F4]/70">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Compass className="w-6 h-6 text-[#F27D26]" />
              <span className="font-serif text-xl font-bold text-white tracking-wider uppercase">
                Travelora
              </span>
            </div>
            <p className="text-[#F5F5F4]/60 font-light leading-relaxed">
              Travelora is the premiere luxury travel marketplace uniting global adventurers with hand-crafted bespoke itineraries, 5-star hotels, and VIP regional excursions.
            </p>
            <div className="flex items-center space-x-3 text-[#D4B483]">
              <span className="p-2 rounded-lg bg-white/5 border border-white/10 hover:text-[#F27D26] cursor-pointer transition-colors">
                Instagram
              </span>
              <span className="p-2 rounded-lg bg-white/5 border border-white/10 hover:text-[#F27D26] cursor-pointer transition-colors">
                Facebook
              </span>
              <span className="p-2 rounded-lg bg-white/5 border border-white/10 hover:text-[#F27D26] cursor-pointer transition-colors">
                YouTube
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-bold text-[#D4B483] text-sm uppercase tracking-wider mb-4">
              Top Destinations
            </h4>
            <ul className="space-y-2">
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Dubai, United Arab Emirates</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Maldives Atolls</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Istanbul, Turkey</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Interlaken, Switzerland</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Ubud, Bali</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Paris, France</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-[#D4B483] text-sm uppercase tracking-wider mb-4">
              Tour Categories
            </h4>
            <ul className="space-y-2">
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Luxury Honeymoon Packages</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Family Escapes</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Private Desert Safaris</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Alpine Scenic Rail Journeys</li>
              <li className="hover:text-[#F27D26] cursor-pointer transition-colors">Overwater Villa Retreats</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-[#D4B483] text-sm uppercase tracking-wider mb-4">
              VIP Assistance
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <a
                  href="https://wa.me/923001234567?text=Hello!%20I%20would%20like%20to%20inquire%20about%20Travelora%20Luxury%20Tours."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 font-bold transition-colors text-emerald-400 underline decoration-emerald-500/40"
                >
                  WhatsApp: +92 300-1234567
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F27D26]" />
                <span>24/7 Concierge: +1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#F27D26]" />
                <span>concierge@travelora.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#F27D26]" />
                <span>5th Avenue Executive Suite, NY</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Payment Gateways */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F5F5F4]/40 gap-4">
          <p>© 2026 Travelora Luxury Travel Inc. All Rights Reserved.</p>

          <div className="flex items-center space-x-3 text-[#D4B483] font-bold uppercase text-[10px] tracking-widest">
            <span>Secured By Stripe</span>
            <span>•</span>
            <span>Visa</span>
            <span>•</span>
            <span>Mastercard</span>
            <span>•</span>
            <span>Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
