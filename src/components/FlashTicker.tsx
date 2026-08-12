import React from 'react';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';

interface FlashTickerProps {
  onSelectDealPackage: (packageId: string) => void;
}

export const FlashTicker: React.FC<FlashTickerProps> = ({ onSelectDealPackage }) => {
  const deals = [
    { title: '🔥 Dubai 7 Days - 31% OFF ($899)', pkgId: 'pkg-dubai-7d' },
    { title: '🌴 Maldives Overwater Pool Villa - 20% OFF ($1899)', pkgId: 'pkg-maldives-10d' },
    { title: '🕌 Istanbul & Cappadocia Balloon Tour - 25% OFF ($749)', pkgId: 'pkg-istanbul-8d' },
    { title: '🏔️ Swiss Alps First-Class Express - 18% OFF ($1299)', pkgId: 'pkg-swiss-6d' },
    { title: '✈️ Free VIP Airport Transfer & Spa Voucher on All Bookings!', pkgId: 'pkg-dubai-7d' },
  ];

  return (
    <div className="bg-[#050B18] text-[#D4B483] text-xs py-2 border-b border-white/10 overflow-hidden relative z-40">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 shrink-0 bg-[#F27D26]/10 px-2.5 py-0.5 rounded-full border border-[#F27D26]/30 text-[#F27D26] font-bold tracking-widest uppercase text-[10px]">
          <Flame className="w-3.5 h-3.5 text-[#F27D26] animate-pulse" />
          <span>Flash Deals</span>
        </div>

        <div className="overflow-hidden whitespace-nowrap mx-4 flex-1">
          <div className="inline-flex space-x-8 animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
            {deals.concat(deals).map((deal, idx) => (
              <button
                key={idx}
                onClick={() => onSelectDealPackage(deal.pkgId)}
                className="inline-flex items-center space-x-2 text-[#F5F5F4]/80 hover:text-[#F27D26] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#D4B483]" />
                <span className="font-medium text-xs">{deal.title}</span>
                <ArrowRight className="w-3 h-3 text-[#F27D26]" />
              </button>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex items-center space-x-1 text-[11px] text-white/50 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-ping inline-block mr-1" />
          <span>Limited Availability</span>
        </div>
      </div>
    </div>
  );
};
