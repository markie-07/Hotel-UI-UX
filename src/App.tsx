import React, { useState, useEffect } from 'react';
import {
  Compass, Palmtree, Heart, Calendar, Star, CheckCircle2, Info,
  MapPin, X, ArrowRight, Waves, ShieldCheck, Sparkles, AlertTriangle,
  MessageSquare, Anchor, HelpCircle
} from 'lucide-react';
import { Villa, Review, Booking, SearchQuery, UserProfile } from './types';
import { ALL_VILLAS, AMENITIES_LIST, ALL_LOCATIONS } from './data/villas';
import Navbar from './components/Navbar';
import SearchHero from './components/SearchHero';
import VillaCard from './components/VillaCard';
import VillaDetails from './components/VillaDetails';
import CheckoutView from './components/CheckoutView';
import BookingsDashboard from './components/BookingsDashboard';
import LandingPage from './components/LandingPage';
import { motion, AnimatePresence } from 'motion/react';


interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warn';
}

export default function App() {
  // Navigation & Views
  const [activeTab, setActiveTab] = useState<'home' | 'villas' | 'favorites' | 'bookings' | 'checkout'>('home');
  const [selectedVillaId, setSelectedVillaId] = useState<string | null>(null);

  // Core App states
  const [villas, setVillas] = useState<Villa[]>(ALL_VILLAS);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ethereal_favs');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('ethereal_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch (_) {
      return [];
    }
  });

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('All Destinations');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  // Checkout specific parameters
  const [checkoutDetails, setCheckoutDetails] = useState<{
    checkIn: string;
    checkOut: string;
    guests: number;
    chefAddon: boolean;
    spaAddon: boolean;
    nights: number;
  } | null>(null);

  // Toast notices state
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Secondary state configs
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('ethereal_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch (_) {
      return null;
    }
  });

  // Local backups
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('ethereal_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('ethereal_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ethereal_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ethereal_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Notifications handler
  const triggerToast = (message: string, type: 'success' | 'info' | 'warn' = 'success') => {
    const newToast: Toast = {
      id: `toast-${Date.now()}-${Math.random()}`,
      message,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Favoriting System
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const villaName = villas.find((v) => v.id === id)?.name || 'Resort';
    if (favorites.includes(id)) {
      setFavorites((prev) => prev.filter((vId) => vId !== id));
      triggerToast(`Removed "${villaName}" from your wishlists`, 'info');
    } else {
      setFavorites((prev) => [...prev, id]);
      triggerToast(`Saved "${villaName}" to your curated wishlists!`, 'success');
    }
  };

  // Live Villa Review Updates
  const handleAddReview = (villaId: string, review: Review) => {
    setVillas((prevVillas) =>
      prevVillas.map((v) => {
        if (v.id === villaId) {
          const updatedReviews = [review, ...v.reviews];
          const newAvgRating = Number(
            (updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(2)
          );
          return {
            ...v,
            reviews: updatedReviews,
            reviewCount: updatedReviews.length,
            rating: isNaN(newAvgRating) ? v.rating : newAvgRating,
          };
        }
        return v;
      })
    );
    triggerToast('Thank you! Your guest experience review has been verified.', 'success');
  };

  // Filter listings selection helper
  const getFilteredVillas = () => {
    return villas.filter((v) => {
      // 1. Text Query matches location, country, name, or description
      const q = searchQuery.toLowerCase();
      const textMatch =
        q === '' ||
        v.name.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q);

      // 2. Select Location
      const locationMatch =
        searchLocation === 'All Destinations' ||
        v.location.toLowerCase().includes(searchLocation.replace(', Italy', '').toLowerCase());

      // 3. Pricing match
      const priceMatch = v.pricePerNight <= maxPrice;

      // 4. Rating match
      const ratingMatch = v.rating >= ratingFilter;

      // 5. Amenities checklist
      const amenityNames = v.amenities.map((a) => a.name.toLowerCase());
      const amenitiesMatch = selectedAmenities.every((selAmenity) =>
        amenityNames.some((aName) => aName.includes(selAmenity.toLowerCase()))
      );

      return textMatch && locationMatch && priceMatch && ratingMatch && amenitiesMatch;
    });
  };

  const filteredVillas = getFilteredVillas();

  const handleSearchCommit = (query: SearchQuery & { location: string }) => {
    setSearchLocation(query.location);
    setActiveTab('villas');
  };

  const selectedVilla = villas.find((v) => v.id === selectedVillaId) || villas[0];

  const handleBookNowTrigger = (villaId: string) => {
    setSelectedVillaId(villaId);
    setCheckoutDetails({
      checkIn: '2026-06-15',
      checkOut: '2026-06-22',
      guests: 2,
      chefAddon: false,
      spaAddon: false,
      nights: 7,
    });
    setActiveTab('checkout');
  };

  const handleProceedToCheckout = (bookingDetails: {
    villaId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    chefAddon: boolean;
    spaAddon: boolean;
    nights: number;
  }) => {
    setCheckoutDetails(bookingDetails);
    setActiveTab('checkout');
  };

  const handleConfirmBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => {
    const finalBooking: Booking = {
      ...bookingData,
      id: `booking-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };

    setBookings((prev) => [finalBooking, ...prev]);
    triggerToast(`Reservation confirmed for "${bookingData.firstName} ${bookingData.lastName}"!`, 'success');
  };

  const handleCancelBooking = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
    triggerToast(`Stay at "${booking.villaName}" cancelled successfully.`, 'info');
  };

  const toggleAmenityFilter = (amenity: string) => {
    if (selectedAmenities.includes(amenity)) {
      setSelectedAmenities((prev) => prev.filter((a) => a !== amenity));
    } else {
      setSelectedAmenities((prev) => [...prev, amenity]);
    }
  };

  if (!currentUser) {
    return <LandingPage onLogin={(user) => { setCurrentUser(user); triggerToast(`Authorized access for ${user.name}`); }} />;
  }

  return (
    <div className={`bg-background text-stone-900 font-sans min-h-screen relative flex flex-col ${activeTab === 'home' ? 'pt-0' : 'pt-20'} selection:bg-luxury-accent selection:text-stone-900 pb-20`}>
      
      {/* Dynamic Toast Portal */}
      <div className="fixed bottom-6 right-6 z-[100] max-w-sm w-full space-y-3 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-stone-900 text-white rounded-lg p-4 shadow-xl border border-stone-800 flex items-start gap-3 animate-slide-up"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-primary-container shrink-0 mt-0.5" />
            ) : toast.type === 'warn' ? (
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            ) : (
              <Info className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-sans text-xs font-semibold leading-relaxed">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Header and top navigation and counters */}
      <Navbar
        activeTab={activeTab === 'checkout' ? 'villas' : activeTab}
        setActiveTab={(tab) => {
          setSelectedVillaId(null);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        favoritesCount={favorites.length}
        bookings={bookings}
        openBookings={() => setActiveTab('bookings')}
        currentUser={currentUser}
        onLogout={() => {
          setCurrentUser(null);
          setActiveTab('home');
          setSelectedVillaId(null);
          triggerToast("You have been signed out securely.", "info");
        }}
      />

      {/* Primary view ports switching */}
      <main className="flex-grow overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + (selectedVillaId || '')}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'home' && (
          <div>
            {/* Massive Landing search banner */}
            <SearchHero onSearch={handleSearchCommit} />

            {/* Immersive Experiential Section */}
            <section className="py-24 max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-primary font-bold">
                    The Ethereal Philosophy
                  </span>
                  <h2 className="font-serif text-3xl md:text-5xl text-stone-950 font-bold leading-tight">
                    Sanctuaries Engineered for Complete Tranquility
                  </h2>
                  <p className="font-sans text-stone-600 text-base leading-relaxed">
                    Ethereal Retreats was conceived as a masterclass in slow travel and architecture. We select and refine only private villas that offer complete isolation, cliffside architectural presence, and expansive oceanside panoramas.
                  </p>
                  <p className="font-sans text-stone-600 text-sm leading-relaxed">
                    Every reservation includes complimentary private helicopter transfers, custom local Michelin chef menus, and 24/7 dedicated butler quarters coordinates. Discover Capri, Positano, Ravello, and Sorrento on your own schedules.
                  </p>
                  <div className="pt-4 flex items-center gap-6">
                    <button
                      onClick={() => {
                        setActiveTab('villas');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest px-6 py-3.5 rounded transition-all shadow cursor-pointer font-bold"
                    >
                      <span>Browse Catalog</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <span className="text-stone-500 font-serif text-sm italic">"Luxury is quietness and curated space."</span>
                  </div>
                </div>

                {/* Imagery Bento Collage */}
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-8 rounded-xl overflow-hidden aspect-[4/3] shadow-md border border-stone-200/50">
                    <img
                      alt="Amalfi view"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqqkcob9iLl1tHciJIgyRKp-i3K_Q7e6PAFxJLXkkhCZ6NwH5MIROHqG3xghJQ4G15N4FhThymMeqMOi3-Y5YNnaObaWKmgblv2cYlZcvfSpayMV4VZGLIkjbkJpL3lNDStHynLnV2k91ik7GLbwSVVJlGnfd1DgHXfUCQW_FxVzWieIMvMdIdRMLc9Ej8uQ92Bnut07ZdXSa0xPmwqDE1poGgDqRngu8MfVVa6nyM4v-CuD9klC8eESgfZaBmtdz_SQ-Hg9llcvx7"
                    />
                  </div>
                  <div className="col-span-4 rounded-xl overflow-hidden aspect-[3/4] shadow-md border border-stone-200/50 mt-12">
                    <img
                      alt="Marble bathing"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw0OS7GSgexF_UXflFYttXfLGXD1-QS61c5u76gRqJGFmoUiwixYyozJ-LnnJLxVM9Hwp1NrNMpDlKxZ9FDU4mbLGvTV4WfqQ4uu5asHsmWS_RXA2DeiDyW8NVGPYT0zOsgPZ4UgB8xK5uSHmWbLKHE9fu2wA6UoUd5lV5ITarDjPhVt3xLQlw7pU7QjCGjhIJNeFEQYExpftifE-9rD89le2QV3jCZaw96trmu-A0uoTaNhlWWfVd7NF438VIcbGAXUYhGdb3u1AJ"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Curated Sanctuaries banner */}
            <section className="py-24 bg-stone-100 border-y border-stone-200/30">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                  <div className="max-w-xl">
                    <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-primary font-bold block mb-2">Exclusive Handpicks</span>
                    <h2 className="font-serif text-3xl md:text-5xl text-stone-950 font-bold">Curated Sanctuaries</h2>
                    <p className="font-sans text-stone-500 text-sm mt-3">Discover our meticulously designed flagship properties highlighting flawless cliff-edge lines.</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('villas');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-primary font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 hover:text-stone-900 group cursor-pointer"
                  >
                    <span>View Full Catalog</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Highlight slider rooms */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {villas.slice(0, 3).map((villa) => (
                    <div key={villa.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-stone-200/50 flex flex-col h-full">
                      <div className="relative h-64 overflow-hidden">
                        <img
                          alt={villa.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover cursor-pointer hover:scale-102 transition-transform duration-500"
                          src={villa.mainImage}
                          onClick={() => {
                            setSelectedVillaId(villa.id);
                            setActiveTab('villas');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                        />
                        <button
                          onClick={(e) => toggleFavorite(villa.id, e)}
                          className="absolute top-4 right-4 glass-panel p-2 rounded-full text-stone-700 hover:text-red-500 transition-colors cursor-pointer"
                        >
                          <Heart className={`w-4 h-4 ${favorites.includes(villa.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>
                      <div className="p-6 flex flex-col flex-grow justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-serif text-lg font-bold text-stone-900">{villa.name}</h3>
                            <span className="flex items-center text-xs font-semibold text-stone-800 gap-0.5">
                              <Star className="w-3.5 h-3.5 fill-primary text-primary" /> {villa.rating}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-stone-500 line-clamp-2 mb-4">{villa.description}</p>
                        </div>
                        <div className="flex justify-between items-center border-t border-stone-100 pt-4 mt-auto">
                          <div>
                            <span className="font-sans text-[9px] text-stone-400 block uppercase">starts at</span>
                            <span className="font-sans text-base font-bold text-stone-900">${villa.pricePerNight.toLocaleString()}/night</span>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedVillaId(villa.id);
                              setActiveTab('villas');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="text-primary hover:text-stone-900 font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
                          >
                            Explore Suit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'villas' && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
            {selectedVillaId ? (
              <VillaDetails
                villa={selectedVilla}
                onBack={() => setSelectedVillaId(null)}
                isFavorite={favorites.includes(selectedVilla.id)}
                onToggleFavorite={toggleFavorite}
                onProceedToCheckout={handleProceedToCheckout}
                onAddReview={handleAddReview}
              />
            ) : (
              <div>
                <div className="mb-12 text-center md:text-left">
                  <h1 className="font-serif text-3xl md:text-5xl text-stone-950 font-bold mb-3">Exquisite Sanctuaries</h1>
                  <p className="font-sans text-stone-500 text-sm max-w-2xl">
                    Discover our handpicked collection of private cliffside villas and luxury suites designed for ultimate quietness.
                  </p>
                </div>

                {/* Catalog layout with filters sidebar and listing grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Dynamic Sidebar Filters */}
                  <aside className="lg:col-span-3 bg-white p-6 rounded-xl border border-stone-200/60 sticky top-24 space-y-8 shadow-sm">
                    {/* Search Field */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold">Text Search</label>
                      <input
                        type="text"
                        placeholder="Search Positano, suite..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded px-3 py-2 text-xs text-stone-800 outline-none focus:border-primary font-sans"
                      />
                    </div>

                    {/* Check Location */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold">Location</label>
                      <select
                        value={searchLocation}
                        onChange={(e) => setSearchLocation(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded px-3 py-2 text-xs text-stone-800 outline-none focus:border-primary font-sans cursor-pointer"
                      >
                        {ALL_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Price Slider */}
                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-xs">
                        <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold">Max pricing</label>
                        <span className="font-sans font-bold text-stone-800">${maxPrice.toLocaleString()}/night</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="4000"
                        step="100"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                        className="w-full accent-primary cursor-pointer h-1 bg-stone-200 rounded-lg appearance-none"
                      />
                      <span className="flex justify-between text-[10px] text-stone-400">
                        <span>$500</span>
                        <span>$4,000+</span>
                      </span>
                    </div>

                    {/* Star ratings filter */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold">Minimum star rating</label>
                      <div className="flex gap-1.5 items-center">
                        {[0, 4.8, 4.9, 5.0].map((rate) => (
                          <button
                            key={rate}
                            onClick={() => setRatingFilter(rate)}
                            className={`flex-1 py-1.5 rounded text-xs font-semibold cursor-pointer border transition-all ${
                              ratingFilter === rate
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-transparent border-stone-200 text-stone-600 hover:border-stone-300'
                            }`}
                          >
                            {rate === 0 ? 'All' : `${rate}★`}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Amenities checkboxes */}
                    <div className="flex flex-col gap-2">
                      <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold">Curated amenities</label>
                      <div className="space-y-2.5 pt-1">
                        {AMENITIES_LIST.map((amenity) => (
                          <label key={amenity} className="flex items-center gap-2.5 cursor-pointer text-xs text-stone-700 select-none font-medium">
                            <input
                              type="checkbox"
                              checked={selectedAmenities.includes(amenity)}
                              onChange={() => toggleAmenityFilter(amenity)}
                              className="accent-primary rounded-sm border-stone-300 text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                            />
                            <span>{amenity}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSearchLocation('All Destinations');
                        setMaxPrice(4000);
                        setRatingFilter(0);
                        setSelectedAmenities([]);
                        triggerToast('Search filters reset successfully.', 'info');
                      }}
                      className="w-full font-sans text-[10px] uppercase tracking-widest font-bold text-center border border-stone-300 py-2.5 hover:bg-stone-50 transition-colors rounded cursor-pointer text-stone-600"
                    >
                      Clear All Filters
                    </button>
                  </aside>

                  {/* Listings Grid display */}
                  <div className="lg:col-span-9 space-y-8">
                    <div className="text-stone-500 text-xs flex justify-between items-center pb-2 border-b border-stone-200/40">
                      <span>Found <strong className="text-stone-800">{filteredVillas.length}</strong> private residences</span>
                      {selectedAmenities.length > 0 && (
                        <span>With specific luxury items</span>
                      )}
                    </div>

                    {filteredVillas.length === 0 ? (
                      <div className="bg-white p-12 text-center rounded-xl border border-stone-200/60 max-w-lg mx-auto shadow-sm">
                        <AlertTriangle className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                        <h3 className="font-serif text-lg font-bold text-stone-800 mb-2">No Properties Match Your Parameters</h3>
                        <p className="font-sans text-xs text-stone-500 leading-relaxed">
                          We recommend relaxing your filters, increasing the pricing maximum, or resetting structural search keywords to discover Ethereal standard slots.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-8 animate-fade-in">
                        {filteredVillas.map((villa) => (
                          <VillaCard
                            key={villa.id}
                            villa={villa}
                            isFavorite={favorites.includes(villa.id)}
                            onToggleFavorite={toggleFavorite}
                            onExplore={(id) => {
                              setSelectedVillaId(id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            onInstantBook={handleBookNowTrigger}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in">
            <div className="mb-12 text-center md:text-left">
              <h1 className="font-serif text-3xl md:text-5xl text-stone-950 font-bold mb-3">Your Curated Wishlists</h1>
              <p className="font-sans text-stone-500 text-sm max-w-2xl">
                A selection of private residences saved for future slow-travel experiences and quiet sanctuaries.
              </p>
            </div>

            {favorites.length === 0 ? (
              <div className="bg-white p-12 rounded-xl border border-stone-200/55 text-center max-w-md mx-auto shadow-sm">
                <Heart className="w-10 h-10 text-stone-300 mx-auto mb-4" />
                <h2 className="font-serif text-lg font-bold text-stone-800 mb-2">No Saved Sanctuaries Yet</h2>
                <p className="font-sans text-xs text-stone-500 mb-8 max-w-xs mx-auto leading-relaxed">
                  Browse our exclusive cliffside collection in Positano, Capri, and Ravello and save them to plan future trips.
                </p>
                <button
                  onClick={() => setActiveTab('villas')}
                  className="bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest px-5 py-3 rounded transition-all shadow font-bold cursor-pointer"
                >
                  Explore Sanctuaries
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
                {villas
                  .filter((v) => favorites.includes(v.id))
                  .map((villa) => (
                    <VillaCard
                      key={villa.id}
                      villa={villa}
                      isFavorite={true}
                      onToggleFavorite={toggleFavorite}
                      onExplore={(id) => {
                        setSelectedVillaId(id);
                        setActiveTab('villas');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      onInstantBook={handleBookNowTrigger}
                    />
                  ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'bookings' && (
          <BookingsDashboard
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onExploreVillas={() => setActiveTab('villas')}
          />
        )}

        {activeTab === 'checkout' && checkoutDetails && (
          <div className="animate-fade-in">
            <CheckoutView
              villa={selectedVilla}
              bookingDetails={checkoutDetails}
              onBack={() => {
                setActiveTab('villas');
                setSelectedVillaId(selectedVilla.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onConfirmBooking={handleConfirmBooking}
            />

            {/* Simulated Coastal Success Modal Overlay */}
            {bookings.some((b) => b.villaId === selectedVilla.id && b.status === 'confirmed' && (b.createdAt === bookings[0]?.createdAt)) && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/90 backdrop-blur-md animate-fade-in">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl max-w-lg text-center mx-4 border border-stone-200 relative overflow-hidden">
                  {/* Sun element representing quiet luxury */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary-fixed/20 blur-xl"></div>
                  
                  <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-200">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  
                  <h2 className="font-serif text-2xl md:text-3xl text-stone-950 font-bold mb-4">Your Sanctuary Awaits</h2>
                  
                  <div className="space-y-4 mb-8 text-stone-600 text-xs md:text-sm font-sans max-w-md mx-auto leading-relaxed">
                    <p>Thank you for choosing <strong>{selectedVilla.name}</strong> on the stunning cliffside coordinates of {selectedVilla.location}.</p>
                    <p>A pristine digital welcome card containing local helicopter contact details and in-villa check schedules has been dispatched secure to your credentials.</p>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => {
                        setActiveTab('bookings');
                        setSelectedVillaId(null);
                        setCheckoutDetails(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest font-bold py-3.5 px-6 rounded-lg transition-colors shadow-md cursor-pointer"
                    >
                      Manage Stay Itinerary
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('home');
                        setSelectedVillaId(null);
                        setCheckoutDetails(null);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="border border-stone-300 hover:bg-stone-50 text-stone-700 font-sans text-xs uppercase tracking-widest font-bold py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
                    >
                      Return Home
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Exquisite Footer */}
      <footer className="bg-white border-t border-stone-200/50 w-full mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="col-span-1 md:col-span-1 space-y-4">
            <h4 className="font-serif text-xl font-bold text-stone-950 tracking-tight">Ethereal Retreats</h4>
            <p className="font-sans text-xs text-stone-500 leading-relaxed">
              Curating architectural serenity and slow luxury for the discerning world traveler.
            </p>
          </div>

          <div className="space-y-4">
            <h5 className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">Destinations</h5>
            <ul className="space-y-2 text-xs text-stone-500">
              <li><button onClick={() => { setSearchLocation('Amalfi Coast, Italy'); setActiveTab('villas'); }} className="hover:text-primary transition-colors cursor-pointer">Amalfi Coast, Italy</button></li>
              <li><button onClick={() => { setSearchLocation('Positano, Italy'); setActiveTab('villas'); }} className="hover:text-primary transition-colors cursor-pointer">Positano Cliffside</button></li>
              <li><button onClick={() => { setSearchLocation('Capri, Italy'); setActiveTab('villas'); }} className="hover:text-primary transition-colors cursor-pointer">Capri Private Island</button></li>
              <li><button onClick={() => { setSearchLocation('Ravello, Italy'); setActiveTab('villas'); }} className="hover:text-primary transition-colors cursor-pointer">Ravello Highlands</button></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">The Experience</h5>
            <ul className="space-y-2 text-xs text-stone-500">
              <li><a href="#" className="hover:text-primary transition-colors">Michelin Culinary Plan</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Aerospace Heli-Ports</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Wellness Spa Sanctuaries</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Discreet Butler Protocol</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-sans text-[10px] uppercase tracking-widest text-primary font-bold">Discretion &amp; Trust</h5>
            <ul className="space-y-2 text-xs text-stone-500">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Charter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Operations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Eco Restoration Code</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Concierge Communications</a></li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-4 border-t border-stone-100 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center text-[10px] text-stone-400 gap-4">
            <p>© 2026 Ethereal Retreats Ltd. Absolute copyright preserved.</p>
            <div className="flex gap-4">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-primary" /> Verified Quiet Luxury Seal</span>
              <span className="flex items-center gap-1"><Anchor className="w-3.5 h-3.5 text-primary" /> Mediterranean Yachting Guild Partner</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
