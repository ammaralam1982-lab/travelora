import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, Star, Compass } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';

interface InteractiveWorldMapProps {
  onSelectDestination: (destName: string) => void;
}

export const InteractiveWorldMap: React.FC<InteractiveWorldMapProps> = ({
  onSelectDestination,
}) => {
  const [selectedPin, setSelectedPin] = useState(DESTINATIONS[0]);

  // Coordinates normalized relative to map box (x%, y%)
  const pins = [
    { destId: 'dest-dubai', x: '63%', y: '48%' },
    { destId: 'dest-maldives', x: '68%', y: '62%' },
    { destId: 'dest-istanbul', x: '56%', y: '38%' },
    { destId: 'dest-switzerland', x: '49%', y: '32%' },
    { destId: 'dest-bali', x: '80%', y: '68%' },
    { destId: 'dest-paris', x: '47%', y: '30%' },
    { destId: 'dest-tokyo', x: '88%', y: '38%' },
  ];

  return (
    <section className="py-20 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-1">
          <span className="text-[#F27D26] text-xs font-bold uppercase tracking-[0.3em] block">
            Interactive World Explorer
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
            Discover Global Destinations on the Map
          </h2>
          <p className="text-[#F5F5F4]/70 text-sm mt-1 font-light">
            Click on any interactive hotspot to view luxury packages, hotel options, and starting rates.
          </p>
        </div>

        {/* Map Container */}
        <div className="relative w-full h-[380px] sm:h-[500px] bg-[#050B18]/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-4 overflow-hidden flex items-center justify-center">
          {/* World Vector Graphic Background */}
          <div
            className="absolute inset-0 opacity-20 bg-contain bg-center bg-no-repeat pointer-events-none"
            style={{
              backgroundImage: `url("https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg")`,
              filter: 'invert(1) opacity(0.5)',
            }}
          />

          {/* Map Grid overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

          {/* Pins */}
          {pins.map((pin) => {
            const destObj = DESTINATIONS.find((d) => d.id === pin.destId);
            if (!destObj) return null;

            const isSelected = selectedPin.id === destObj.id;

            return (
              <div
                key={pin.destId}
                style={{ left: pin.x, top: pin.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  onClick={() => setSelectedPin(destObj)}
                  className="relative group cursor-pointer"
                >
                  <span className="absolute -inset-2 rounded-full bg-[#F27D26]/30 animate-ping" />
                  <div
                    className={`p-2.5 rounded-full shadow-xl transition-all ${
                      isSelected
                        ? 'bg-[#F27D26] text-white scale-125 border-2 border-white'
                        : 'bg-[#050B18] text-[#F27D26] border border-white/20 hover:bg-[#F27D26] hover:text-white'
                    }`}
                  >
                    <MapPin className="w-5 h-5 fill-current" />
                  </div>
                </button>
              </div>
            );
          })}

          {/* Selected Destination Card Popup */}
          <motion.div
            key={selectedPin.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-96 backdrop-blur-2xl bg-[#050B18]/90 p-5 rounded-2xl border border-white/20 shadow-2xl z-30"
          >
            <div className="flex items-center space-x-3">
              <img
                src={selectedPin.image}
                alt={selectedPin.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1">
                <span className="text-[10px] uppercase font-bold text-[#D4B483] block">
                  {selectedPin.country}
                </span>
                <h4 className="font-serif font-bold text-lg text-white">
                  {selectedPin.name}
                </h4>
                <div className="flex items-center space-x-2 text-xs text-[#F27D26] font-semibold mt-0.5">
                  <Star className="w-3.5 h-3.5 fill-[#F27D26]" />
                  <span>{selectedPin.rating} Rating</span>
                  <span className="text-white/30">•</span>
                  <span className="text-white/80">{selectedPin.packageCount} Tours</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#F5F5F4]/70 mt-3 line-clamp-2 font-light">
              {selectedPin.description}
            </p>

            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase text-[#D4B483] block font-semibold">Starting Price</span>
                <span className="font-serif text-lg font-bold text-[#F27D26]">
                  ${selectedPin.startingPrice}
                </span>
              </div>

              <button
                onClick={() => onSelectDestination(selectedPin.name)}
                className="px-4 py-2 bg-[#F27D26] hover:bg-[#e06c19] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-[#F27D26]/20 flex items-center space-x-1 cursor-pointer"
              >
                <span>View Tours</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
