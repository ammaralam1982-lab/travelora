import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { FlashTicker } from './components/FlashTicker';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PopularDestinations } from './components/PopularDestinations';
import { FeaturedPackages } from './components/FeaturedPackages';
import { TravelCategories } from './components/TravelCategories';
import { DealsSection } from './components/DealsSection';
import { HotelsSection } from './components/HotelsSection';
import { ExperiencesSection } from './components/ExperiencesSection';
import { InteractiveWorldMap } from './components/InteractiveWorldMap';
import { TravelInspiration } from './components/TravelInspiration';
import { CustomerReviews, TrustSafetySection } from './components/CustomerReviews';
import { CustomTripRequestForm } from './components/CustomTripRequest';
import { Footer } from './components/Footer';
import { AITravelAssistant } from './components/AITravelAssistant';
import { AITripPlannerModal } from './components/AITripPlannerModal';
import { PackageDetailModal } from './components/PackageDetailModal';
import { BookingModal } from './components/BookingModal';
import { PackageCompareModal } from './components/PackageCompareModal';
import { UserDashboardModal } from './components/UserDashboardModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { PACKAGES } from './data/travelData';
import { Package, Booking, CustomTripRequest as CustomTripRequestType } from './types';

export function App() {
  const [loading, setLoading] = useState(true);

  // Filters & State
  const [selectedDestinationFilter, setSelectedDestinationFilter] = useState<string | undefined>();
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string | undefined>();
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [bookingPackage, setBookingPackage] = useState<Package | null>(null);
  const [bookingOptions, setBookingOptions] = useState<any>(null);

  // Wishlist & Comparison
  const [wishlistIds, setWishlistIds] = useState<string[]>(['pkg-dubai-7d', 'pkg-maldives-10d']);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Modals
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isUserDashboardOpen, setIsUserDashboardOpen] = useState(false);
  const [userDashboardTab, setUserDashboardTab] = useState<'bookings' | 'wishlist' | 'requests'>('bookings');
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  // User State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customRequests, setCustomRequests] = useState<CustomTripRequestType[]>([]);

  // AI Assistant Context
  const [assistantContextPackage, setAssistantContextPackage] = useState<Package | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  const selectedPackageObj = PACKAGES.find((p) => p.id === selectedPackageId) || null;
  const comparedPackagesObj = PACKAGES.filter((p) => compareIds.includes(p.id));

  const handleToggleWishlist = (pkgId: string) => {
    if (wishlistIds.includes(pkgId)) {
      setWishlistIds(wishlistIds.filter((id) => id !== pkgId));
    } else {
      setWishlistIds([...wishlistIds, pkgId]);
    }
  };

  const handleNavigateToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearch = (filters: { destination: string; travelType: string }) => {
    if (filters.destination && filters.destination !== 'All') {
      setSelectedDestinationFilter(filters.destination);
    } else {
      setSelectedDestinationFilter(undefined);
    }

    if (filters.travelType && filters.travelType !== 'All') {
      setSelectedTypeFilter(filters.travelType);
    } else {
      setSelectedTypeFilter(undefined);
    }

    // Scroll to tours section
    const toursSection = document.getElementById('tours');
    if (toursSection) {
      toursSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
  };

  const handleCustomRequestSubmit = (reqData: any) => {
    const newReq: CustomTripRequestType = {
      id: `REQ-${Date.now()}`,
      status: 'In Review',
      createdAt: new Date().toLocaleDateString(),
      ...reqData,
    };
    setCustomRequests([newReq, ...customRequests]);
  };

  return (
    <div className="bg-[#050B18] text-[#F5F5F4] font-sans min-h-screen relative selection:bg-[#F27D26] selection:text-white">
      {/* Immersive Theme Ambient Radial Background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% -20%, #1E3A8A 0%, transparent 60%), radial-gradient(circle at 10% 80%, #F27D26 0%, transparent 25%)',
        }}
      />

      <div className="relative z-10">
        {/* Top Flash Deal Ticker */}
      <FlashTicker />

      {/* Main Navbar */}
      <Navbar
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => handleNavigateToSection('tours')}
        onOpenWishlist={() => {
          setUserDashboardTab('wishlist');
          setIsUserDashboardOpen(true);
        }}
        onOpenUserDashboard={() => {
          setUserDashboardTab('bookings');
          setIsUserDashboardOpen(true);
        }}
        onOpenAdminDashboard={() => setIsAdminDashboardOpen(true)}
        onOpenAIPlanner={() => setIsPlannerOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Hero Section */}
      <Hero
        onSearchSubmit={handleHeroSearch}
        onExploreClick={() => handleNavigateToSection('destinations')}
        onPlanTripClick={() => setIsPlannerOpen(true)}
        onSelectPackage={(id) => setSelectedPackageId(id)}
      />

      {/* Popular Destinations Slider */}
      <PopularDestinations
        onSelectDestination={(destName) => {
          setSelectedDestinationFilter(destName);
          const toursSec = document.getElementById('tours');
          if (toursSec) toursSec.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Featured Packages Grid */}
      <FeaturedPackages
        onSelectPackage={(id) => setSelectedPackageId(id)}
        onBookPackage={(pkg) => setBookingPackage(pkg)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        selectedDestinationFilter={selectedDestinationFilter}
        selectedTypeFilter={selectedTypeFilter}
      />

      {/* Travel Categories */}
      <TravelCategories
        onSelectCategory={(catType) => {
          setSelectedTypeFilter(catType);
          const toursSec = document.getElementById('tours');
          if (toursSec) toursSec.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Deals Section */}
      <DealsSection
        onSelectPackage={(id) => setSelectedPackageId(id)}
        onBookPackage={(pkg) => setBookingPackage(pkg)}
      />

      {/* Luxury Hotels Section */}
      <HotelsSection />

      {/* Curated Experiences Section */}
      <ExperiencesSection />

      {/* Interactive World Map */}
      <InteractiveWorldMap
        onSelectDestination={(destName) => {
          setSelectedDestinationFilter(destName);
          const toursSec = document.getElementById('tours');
          if (toursSec) toursSec.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Travel Inspiration Journal */}
      <TravelInspiration />

      {/* Customer Reviews & Trust Badges */}
      <CustomerReviews />
      <TrustSafetySection />

      {/* Custom Trip Request Form */}
      <CustomTripRequestForm onSubmitRequest={handleCustomRequestSubmit} />

      {/* Footer */}
      <Footer />

      {/* Floating Widgets */}
      <AITravelAssistant
        onSelectPackage={(id) => setSelectedPackageId(id)}
        contextPackage={assistantContextPackage}
      />
      <WhatsAppButton />

      {/* Modals */}
      <PackageDetailModal
        pkg={selectedPackageObj}
        onClose={() => setSelectedPackageId(null)}
        onBookPackage={(pkg, options) => {
          setBookingOptions(options);
          setBookingPackage(pkg);
          setSelectedPackageId(null);
        }}
        isWishlisted={selectedPackageId ? wishlistIds.includes(selectedPackageId) : false}
        onToggleWishlist={handleToggleWishlist}
        onOpenAssistantWithContext={(pkg) => {
          setAssistantContextPackage(pkg);
          setSelectedPackageId(null);
        }}
      />

      <BookingModal
        pkg={bookingPackage}
        initialOptions={bookingOptions}
        onClose={() => {
          setBookingPackage(null);
          setBookingOptions(null);
        }}
        onConfirmBooking={handleConfirmBooking}
      />

      <AITripPlannerModal
        isOpen={isPlannerOpen}
        onClose={() => setIsPlannerOpen(false)}
        onBookCustomItinerary={(itinerary) => {
          setIsPlannerOpen(false);
          // Auto select first package matching destination or default
          const matchedPkg = PACKAGES.find((p) =>
            p.destinationName.toLowerCase().includes(itinerary.destination.toLowerCase())
          ) || PACKAGES[0];
          setBookingPackage(matchedPkg);
        }}
      />

      <PackageCompareModal
        packages={comparedPackagesObj.length > 0 ? comparedPackagesObj : PACKAGES.slice(0, 3)}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onBookPackage={(pkg) => setBookingPackage(pkg)}
      />

      <UserDashboardModal
        isOpen={isUserDashboardOpen}
        onClose={() => setIsUserDashboardOpen(false)}
        bookings={bookings}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        customRequests={customRequests}
        onSelectPackage={(id) => setSelectedPackageId(id)}
        initialTab={userDashboardTab}
      />

      <AdminDashboardModal
        isOpen={isAdminDashboardOpen}
        onClose={() => setIsAdminDashboardOpen(false)}
        bookings={bookings}
        customRequests={customRequests}
      />

      {/* Floating WhatsApp CTA Button */}
      <WhatsAppButton />
      </div>
    </div>
  );
}

export default App;
