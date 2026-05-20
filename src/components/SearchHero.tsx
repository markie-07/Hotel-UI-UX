import React, { useState } from 'react';
import { Calendar as CalendarIcon, Users, Search, MapPin } from 'lucide-react';
import { SearchQuery } from '../types';
import { ALL_LOCATIONS } from '../data/villas';

interface SearchHeroProps {
  onSearch: (query: SearchQuery & { location: string }) => void;
  initialQuery?: SearchQuery & { location: string };
}

export default function SearchHero({ onSearch, initialQuery }: SearchHeroProps) {
  const [location, setLocation] = useState(initialQuery?.location || 'All Destinations');
  const [checkIn, setCheckIn] = useState(initialQuery?.checkIn || '2026-06-15');
  const [checkOut, setCheckOut] = useState(initialQuery?.checkOut || '2026-06-22');
  const [guests, setGuests] = useState(initialQuery?.guests || '2 Adults');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ location, checkIn, checkOut, guests });
  };

  return (
    <header className="relative w-full h-[640px] md:h-[720px] flex items-center justify-center pt-20 overflow-hidden">
      {/* Immersive highkey background */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Luxurious hotel resort with an infinity pool overlooking a serene ocean at sunset."
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAFUCIFCaqsjxU6DgnAHkvwEdWsAj-0tFC0ukO1O7tJThRzvFcBMAftXnXD2aEc8LMHjDlwYgaPJ29w8rursw9Ls8-EEh-n0d5yPcUzeUzeR2EelZ1HOu6SiK3AHeviU4lDajFJxeBvaJPwSf5ZB7uysKQPcA_Ek9Wji9Uh1RMt2RdX0EcRuF8QDqDfruHoWatsUc7lHvMtUchuzCoTZ6o7GcCjZArzlYUmBG2zgPtbFRlOYo-KSmWQscFPwUmq9WpVLGAPpG5OBD4"
        />
        {/* Soft luxury linear overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-900/20 to-background"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col items-center text-center -mt-10">
        <span className="font-sans text-xs uppercase tracking-[0.3em] text-white font-bold mb-4 drop-shadow-sm">
          A Private World of Quiet Luxury
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 font-bold drop-shadow-lg tracking-tight leading-tight max-w-4xl">
          Your Sanctuary <br className="hidden md:block" /> of Serenity
        </h1>
        <p className="font-sans text-base md:text-xl text-white/95 max-w-2xl mb-12 drop-shadow font-light">
          Experience unparalleled privacy and bespoke concierge care in the Amalfi Coast’s most exclusive cliffside residences.
        </p>

        {/* Search Panel */}
        <form
          onSubmit={handleSubmit}
          className="glass-panel rounded-xl p-4 md:p-6 w-full max-w-4xl flex flex-col md:flex-row gap-4 items-end shadow-2xl relative"
        >
          {/* Destination Dropdown */}
          <div className="w-full md:w-1/4 flex flex-col gap-1 text-left">
            <label className="font-sans text-[10px] text-stone-700 uppercase tracking-widest font-bold px-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" /> Destination
            </label>
            <div className="relative bg-white/80 rounded-t-md border-b-2 border-stone-300 focus-within:border-primary transition-colors">
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent border-0 ring-0 focus:ring-0 pl-3 pr-8 py-3 text-xs font-semibold text-stone-800 outline-none appearance-none cursor-pointer"
              >
                {ALL_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc} className="text-stone-800">
                    {loc}
                  </option>
                ))}
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 text-xs pointer-events-none">▼</span>
            </div>
          </div>

          {/* Check In Date */}
          <div className="w-full md:w-1/4 flex flex-col gap-1 text-left">
            <label className="font-sans text-[10px] text-stone-700 uppercase tracking-widest font-bold px-1 flex items-center gap-1">
              <CalendarIcon className="w-3 h-3 text-primary" /> Check-in
            </label>
            <div className="relative bg-white/80 rounded-t-md border-b-2 border-stone-300 focus-within:border-primary transition-colors">
              <input
                type="date"
                min="2026-05-20"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  if (checkOut <= e.target.value) {
                    const d = new Date(e.target.value);
                    d.setDate(d.getDate() + 7);
                    setCheckOut(d.toISOString().split('T')[0]);
                  }
                }}
                className="w-full bg-transparent border-0 ring-0 focus:ring-0 px-3 py-2.5 text-xs font-semibold text-stone-800 outline-none"
              />
            </div>
          </div>

          {/* Check Out Date */}
          <div className="w-full md:w-1/4 flex flex-col gap-1 text-left">
            <label className="font-sans text-[10px] text-stone-700 uppercase tracking-widest font-bold px-1 flex items-center gap-1">
              <CalendarIcon className="w-3 h-3 text-primary" /> Check-out
            </label>
            <div className="relative bg-white/80 rounded-t-md border-b-2 border-stone-300 focus-within:border-primary transition-colors">
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent border-0 ring-0 focus:ring-0 px-3 py-2.5 text-xs font-semibold text-stone-800 outline-none"
              />
            </div>
          </div>

          {/* Guests Input */}
          <div className="w-full md:w-1/4 flex flex-col gap-1 text-left">
            <label className="font-sans text-[10px] text-stone-700 uppercase tracking-widest font-bold px-1 flex items-center gap-1">
              <Users className="w-3 h-3 text-primary" /> Guests
            </label>
            <div className="relative bg-white/80 rounded-t-md border-b-2 border-stone-300 focus-within:border-primary transition-colors">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent border-0 ring-0 focus:ring-0 pl-3 pr-8 py-3 text-xs font-semibold text-stone-800 outline-none appearance-none cursor-pointer"
              >
                <option value="1 Adult">1 Adult</option>
                <option value="2 Adults">2 Adults</option>
                <option value="3 Adults">3 Adults</option>
                <option value="4 Guests">4 Guests</option>
                <option value="Family (5+)">Family (5+)</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 text-xs pointer-events-none">▼</span>
            </div>
          </div>

          {/* Search Trigger */}
          <div className="w-full md:w-1/5">
            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest font-bold py-3.5 rounded transition-all duration-300 shadow-md flex items-center justify-center gap-2 h-11 active:scale-95 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </header>
  );
}
