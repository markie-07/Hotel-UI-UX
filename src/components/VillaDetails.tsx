import React, { useState } from 'react';
import {
  ArrowLeft, Star, Users, Bed, Bath, Maximize, MapPin, Sparkles,
  ShieldCheck, Share2, Heart, Send, Plus, Minus, Check, Coffee,
  User, CheckCircle
} from 'lucide-react';
import { Villa, Review, Booking } from '../types';

interface VillaDetailsProps {
  villa: Villa;
  onBack: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onProceedToCheckout: (bookingDetails: {
    villaId: string;
    checkIn: string;
    checkOut: string;
    guests: number;
    chefAddon: boolean;
    spaAddon: boolean;
    nights: number;
  }) => void;
  onAddReview: (villaId: string, review: Review) => void;
}

export default function VillaDetails({
  villa,
  onBack,
  isFavorite,
  onToggleFavorite,
  onProceedToCheckout,
  onAddReview,
}: VillaDetailsProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [checkIn, setCheckIn] = useState('2026-06-15');
  const [checkOut, setCheckOut] = useState('2026-06-22');
  const [guestsCount, setGuestsCount] = useState(2);
  const [chefAddon, setChefAddon] = useState(false);
  const [spaAddon, setSpaAddon] = useState(false);

  // Custom User Review inputs
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState('');
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState(false);

  // Cost calculation helpers
  const calculateNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
    return isNaN(diff) ? 1 : diff;
  };

  const nights = calculateNights();
  const baseCost = villa.pricePerNight * nights;
  const chefCost = chefAddon ? 350 * nights : 0;
  const spaCost = spaAddon ? 250 * guestsCount : 0;
  const conciergeFee = 150;
  const taxes = Math.round((baseCost + chefCost + spaCost) * 0.12);
  const totalCost = baseCost + chefCost + spaCost + conciergeFee + taxes;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) return;

    const newReview: Review = {
      id: `rev-custom-${Date.now()}`,
      author: newReviewAuthor,
      avatar: newReviewAuthor.slice(0, 2).toUpperCase(),
      date: 'May 2026',
      rating: newReviewRating,
      content: newReviewContent,
    };

    onAddReview(villa.id, newReview);
    setNewReviewAuthor('');
    setNewReviewContent('');
    setNewReviewRating(5);
    setReviewSuccessMsg(true);
    setTimeout(() => setReviewSuccessMsg(false), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-28 pb-12 animate-fade-in">
      {/* Return Navigation */}
      <div className="flex justify-between items-center mb-8 border-b border-stone-200/40 pb-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-stone-600 hover:text-primary transition-colors font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to private collection</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => onToggleFavorite(villa.id, e)}
            className="p-2.5 rounded-full border border-stone-200 hover:bg-stone-50 transition-colors text-stone-700 cursor-pointer flex items-center gap-2 text-xs uppercase tracking-wider font-semibold"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            <span>{isFavorite ? 'Saved to wishlists' : 'Save to wishlist'}</span>
          </button>
        </div>
      </div>

      {/* Property Title & Location Profile Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="bg-stone-100 text-stone-700 font-sans text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-stone-200/50">
            Luxury Private Villa
          </span>
          <span className="flex items-center text-primary font-sans text-xs font-semibold gap-1">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span>{villa.rating} ({villa.reviewCount} reviews)</span>
          </span>
        </div>

        <h1 className="font-serif text-3xl md:text-5xl text-stone-900 font-bold leading-tight mb-3">
          {villa.name}
        </h1>

        <p className="flex items-center gap-1.5 text-stone-500 text-sm font-sans">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{villa.location}</span>
        </p>
      </div>

      {/* High-Contrast Split Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
        
        {/* Left Column (Image Gallery, Specs, Description, Amenities, Reviews) */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* Media Image Gallery */}
          <section className="space-y-4">
            <div className="rounded-xl overflow-hidden relative group h-[320px] md:h-[480px]">
              <img
                alt={villa.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700 cursor-zoom-in"
                src={villa.gallery[activePhotoIndex] || villa.mainImage}
              />
            </div>
            
            {/* Elegant Horizontal Thumbnails tray */}
            <div className="grid grid-cols-4 md:grid-cols-5 gap-3">
              {villa.gallery.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActivePhotoIndex(i)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden relative group border-2 transition-all cursor-pointer ${
                    activePhotoIndex === i ? 'border-primary' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    alt={`Gallery preview thumb ${i + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={img}
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Core Specifications / Metrics Card */}
          <section className="bg-stone-50/50 rounded-xl p-6 border border-stone-200/50">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Guests</span>
                <span className="font-sans text-sm font-bold text-stone-800 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-stone-500" /> {villa.capacityGuests} Capacity
                </span>
              </div>
              <div>
                <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Bedrooms</span>
                <span className="font-sans text-sm font-bold text-stone-800 flex items-center gap-1.5">
                  <Bed className="w-4 h-4 text-stone-500" /> {villa.bedrooms} {villa.bedrooms === 1 ? 'Room' : 'Rooms'}
                </span>
              </div>
              <div>
                <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Baths</span>
                <span className="font-sans text-sm font-bold text-stone-800 flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-stone-500" /> {villa.bathrooms} Baths
                </span>
              </div>
              <div>
                <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest block mb-1">Square Feet</span>
                <span className="font-sans text-sm font-bold text-stone-800 flex items-center gap-1.5">
                  <Maximize className="w-4 h-4 text-stone-500" /> {villa.squareFeet} sq ft
                </span>
              </div>
            </div>
          </section>

          {/* Description Section */}
          <section className="space-y-4">
            <h3 className="font-serif text-2xl text-stone-950 font-bold">The Sanctuary</h3>
            <div className="font-sans text-stone-600 text-base leading-relaxed space-y-4">
              <p>{villa.description}</p>
              {villa.detailedDescription && <p>{villa.detailedDescription}</p>}
            </div>
          </section>

          {/* Amenities Details */}
          <section className="border-t border-stone-200/60 pt-10">
            <h3 className="font-serif text-2xl text-stone-950 font-bold mb-6">Bespoke Inclusions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {villa.amenities.map((amenity) => (
                <div key={amenity.id} className="flex items-start gap-4 p-4 bg-stone-50 hover:bg-stone-100/50 rounded-lg border border-stone-200/30 transition-colors">
                  <div className="p-3 bg-white rounded-full text-primary border border-stone-200/40">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-stone-800 mb-1">{amenity.name}</h4>
                    <p className="font-sans text-xs text-stone-500">
                      {amenity.description || 'Curated to ensure the ultimate tranquil quiet-luxury vacation experience.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Guest Reviews & Logs */}
          <section className="border-t border-stone-200/60 pt-10">
            <h3 className="font-serif text-2xl text-stone-950 font-bold mb-6 flex items-center justify-between">
              <span>Guest Experiences</span>
              <span className="font-sans text-xs font-semibold text-stone-500 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-primary text-primary" /> {villa.rating} average score
              </span>
            </h3>

            {/* Existing Review items */}
            <div className="space-y-6 mb-10">
              {villa.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white p-6 rounded-xl border border-stone-200/30 smooth-shadow hover:-translate-y-0.5 transition-transform"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-xs uppercase mr-3">
                        {rev.avatar || rev.author.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-sans text-sm font-bold text-stone-800">{rev.author}</h4>
                        <span className="font-sans text-[10px] text-stone-400 block">{rev.date}</span>
                      </div>
                    </div>
                    {/* Stars */}
                    <div className="flex items-center gap-0.5 text-primary">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3 h-3 ${idx < Math.floor(rev.rating) ? 'fill-primary' : 'text-stone-200'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-sans text-xs text-stone-600 leading-relaxed italic">
                    "{rev.content}"
                  </p>
                </div>
              ))}
            </div>

            {/* Custom Review Form */}
            <div className="bg-stone-50 p-6 rounded-xl border border-stone-250/20">
              <h4 className="font-serif text-lg text-stone-800 font-bold mb-4 flex items-center gap-2">
                <Send className="w-4 h-4 text-primary" /> Share your experience
              </h4>
              <p className="font-sans text-xs text-stone-500 mb-4">
                Have you recently stayed at {villa.name}? We would love to record your feedback for future discerning travelers.
              </p>

              {reviewSuccessMsg && (
                <div className="mb-4 bg-emerald-50 text-emerald-800 px-4 py-3 rounded text-xs flex items-center gap-2 border border-emerald-200 animate-fade-in font-semibold">
                  <CheckCircle className="w-4 h-4" /> Shared Experience reported! Your submission is now displayed below.
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="font-sans text-[10px] uppercase text-stone-500 tracking-wider font-bold">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="bg-white border border-stone-200/80 rounded px-3 py-2 text-xs text-stone-800 outline-none focus:border-primary font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-sans text-[10px] uppercase text-stone-500 tracking-wider font-bold">Rating Score</label>
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="bg-white border border-stone-200/80 rounded px-3 py-2 text-xs text-stone-800 outline-none focus:border-primary font-sans cursor-pointer"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ 5 - Perfectly Exquisite</option>
                      <option value="4">⭐⭐⭐⭐ 4 - Very Serene</option>
                      <option value="3">⭐⭐⭐ 3 - Pleasing</option>
                      <option value="2">⭐⭐ 2 - Standard</option>
                      <option value="1">⭐ 1 - Not Up To Standards</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-sans text-[10px] uppercase text-stone-500 tracking-wider font-bold">Your Message</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your unforgettable stay, the architecture, the local care..."
                    value={newReviewContent}
                    onChange={(e) => setNewReviewContent(e.target.value)}
                    className="bg-white border border-stone-200/80 rounded px-3 py-2 text-xs text-stone-800 outline-none focus:border-primary font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-stone-800 hover:bg-stone-900 text-white font-sans text-xs uppercase tracking-widest py-2 px-5 rounded transition-all cursor-pointer font-bold"
                >
                  Publish Review
                </button>
              </form>
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Quote Calculator */}
        <div className="lg:col-span-4 sticky top-28 bg-white p-6 md:p-8 rounded-xl border border-stone-200 smooth-shadow">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="font-serif text-3xl font-bold text-stone-950">${villa.pricePerNight.toLocaleString()}</span>
              <span className="font-sans text-stone-500 text-xs"> / night</span>
            </div>
            <div className="font-sans text-xs text-stone-500">
              Capacity: {villa.capacityGuests} guests
            </div>
          </div>

          <div className="border border-stone-200 rounded-lg overflow-hidden mb-6">
            <div className="flex border-b border-stone-200">
              <div className="flex-1 p-3 border-r border-stone-200 bg-stone-50/50">
                <label className="block font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold mb-1">Check-In</label>
                <input
                  type="date"
                  min="2026-05-20"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent border-0 p-0 text-xs font-semibold text-stone-800 outline-none"
                />
              </div>
              <div className="flex-1 p-3 bg-stone-50/50">
                <label className="block font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold mb-1">Check-Out</label>
                <input
                  type="date"
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent border-0 p-0 text-xs font-semibold text-stone-800 outline-none"
                />
              </div>
            </div>

            <div className="p-3 border-b border-stone-200 flex justify-between items-center bg-stone-50/20">
              <div>
                <label className="block font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold mb-1">Guests</label>
                <span className="font-sans text-xs font-semibold text-stone-800">{guestsCount} Guests selected</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={guestsCount <= 1}
                  onClick={() => setGuestsCount(guestsCount - 1)}
                  className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-40 cursor-pointer text-xs"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={guestsCount >= villa.capacityGuests}
                  onClick={() => setGuestsCount(guestsCount + 1)}
                  className="w-6 h-6 rounded-full border border-stone-300 flex items-center justify-center text-stone-600 hover:bg-stone-100 disabled:opacity-40 cursor-pointer text-xs"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Luxury Upgrades Section */}
          <div className="mb-6 space-y-3">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2">Bespoke Add-on Services</label>
            
            <button
              type="button"
              onClick={() => setChefAddon(!chefAddon)}
              className={`w-full p-3 rounded-lg border text-left flex items-start justify-between transition-all cursor-pointer ${
                chefAddon ? 'border-primary bg-primary/5' : 'border-stone-200 bg-white hover:bg-stone-50'
              }`}
            >
              <div>
                <span className="font-sans text-xs font-bold text-stone-800 block">Personal Michelin Chef</span>
                <span className="font-sans text-[10px] text-stone-500">Custom in-villa diners refreshed daily</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-sans text-xs font-bold text-primary">$350/day</span>
                {chefAddon && <Check className="w-4.5 h-4.5 text-primary mt-1" />}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSpaAddon(!spaAddon)}
              className={`w-full p-3 rounded-lg border text-left flex items-start justify-between transition-all cursor-pointer ${
                spaAddon ? 'border-primary bg-primary/5' : 'border-stone-200 bg-white hover:bg-stone-50'
              }`}
            >
              <div>
                <span className="font-sans text-xs font-bold text-stone-800 block">Absolute Wellness Spa Pass</span>
                <span className="font-sans text-[10px] text-stone-500">Complete access, herbal steam baths & massages</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-sans text-xs font-bold text-primary">$250/guest</span>
                {spaAddon && <Check className="w-4.5 h-4.5 text-primary mt-1" />}
              </div>
            </button>
          </div>

          {/* Pricing Quote Details */}
          <div className="space-y-3 font-sans text-xs text-stone-500 border-t border-stone-200 pt-4 mb-6">
            <div className="flex justify-between">
              <span>${villa.pricePerNight.toLocaleString()} × {nights} nights</span>
              <span className="text-stone-800 font-semibold">${baseCost.toLocaleString()}</span>
            </div>

            {chefAddon && (
              <div className="flex justify-between text-stone-600">
                <span>Michelin Chef Addition (${nights} days)</span>
                <span className="text-stone-800 font-semibold">${chefCost.toLocaleString()}</span>
              </div>
            )}

            {spaAddon && (
              <div className="flex justify-between text-stone-600">
                <span>Wellness Spa Addition ({guestsCount} guests)</span>
                <span className="text-stone-800 font-semibold">${spaCost.toLocaleString()}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Bespoke Concierge Fee</span>
              <span className="text-stone-800 font-semibold">${conciergeFee.toLocaleString()}</span>
            </div>

            <div className="flex justify-between">
              <span>Estimated Luxury Tax (12%)</span>
              <span className="text-stone-800 font-semibold">${taxes.toLocaleString()}</span>
            </div>

            <div className="flex justify-between border-t border-stone-100 pt-4 font-serif text-lg font-bold text-stone-900">
              <span className="text-stone-800 font-serif">Total Estimate</span>
              <span>${totalCost.toLocaleString()}</span>
            </div>
          </div>

          {/* Booking sequence trigger */}
          <button
            onClick={() => {
              onProceedToCheckout({
                villaId: villa.id,
                checkIn,
                checkOut,
                guests: guestsCount,
                chefAddon,
                spaAddon,
                nights,
              });
            }}
            className="w-full bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest font-bold py-4 rounded transition-all shadow-md active:scale-98 cursor-pointer mt-2"
          >
            Confirm Reservation
          </button>
          <span className="block text-center text-[10px] text-stone-400 font-sans mt-3">
            Secure checkout, encrypted encryption protocols protect your credentials.
          </span>
        </div>
      </div>
    </div>
  );
}
