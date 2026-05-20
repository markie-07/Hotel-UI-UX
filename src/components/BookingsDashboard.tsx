import React, { useState } from 'react';
import { Calendar, Trash2, ShieldCheck, Compass, Info, TrendingUp, DollarSign, Bed, Navigation } from 'lucide-react';
import { Booking } from '../types';

interface BookingsDashboardProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onExploreVillas: () => void;
}

export default function BookingsDashboard({
  bookings,
  onCancelBooking,
  onExploreVillas,
}: BookingsDashboardProps) {
  const [cancelConfirmId, setCancelConfirmId] = useState<string | null>(null);

  // Math stats for dashboard
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const totalNights = confirmedBookings.reduce((sum, b) => sum + b.nights, 0);
  const totalInvested = confirmedBookings.reduce((sum, b) => sum + b.totalPrice, 0);

  const handleCancelClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCancelConfirmId(id);
  };

  const handleCancelConfirm = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onCancelBooking(id);
    setCancelConfirmId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 animate-fade-in">
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-serif text-3xl md:text-5xl text-stone-900 font-bold mb-3">Your Majestic Stays</h1>
        <p className="font-sans text-stone-500 text-sm max-w-2xl">
          Coordinate upcoming flights, access private guides, download itineraries, or manage booking details.
        </p>
      </div>

      {/* Dashboard Stats */}
      {confirmedBookings.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl border border-stone-200/50 shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-primary/10 text-primary rounded-lg">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest font-bold">Planned Sanctuaries</span>
              <p className="font-serif text-2xl font-bold text-stone-900">{confirmedBookings.length} Active</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-200/50 shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-primary/10 text-primary rounded-lg">
              <Calendar className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest font-bold">Total Stays</span>
              <p className="font-serif text-2xl font-bold text-stone-900">{totalNights} Nights</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-200/50 shadow-sm flex items-center gap-4">
            <div className="p-3.5 bg-primary/10 text-primary rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <span className="font-sans text-[10px] text-stone-400 uppercase tracking-widest font-bold">Total Luxury Capital</span>
              <p className="font-serif text-2xl font-bold text-stone-900">${totalInvested.toLocaleString()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Bookings Layout list */}
      {bookings.length === 0 ? (
        <div className="bg-white rounded-xl border border-stone-200/60 p-12 text-center max-w-xl mx-auto shadow-sm">
          <Calendar className="w-12 h-12 text-stone-300 mx-auto mb-4" />
          <h2 className="font-serif text-xl font-bold text-stone-800 mb-2">No Scheduled Sanctuaries Yet</h2>
          <p className="font-sans text-xs text-stone-500 mb-8 max-w-sm mx-auto leading-relaxed">
            Explore our curated private collection in Amalfi, Positano, Capri, and Ravello. Quiet luxury is just a search away.
          </p>
          <button
            onClick={onExploreVillas}
            className="bg-primary hover:bg-primary-dark text-white font-sans text-xs uppercase tracking-widest font-bold py-3 px-6 rounded transition-all shadow-sm cursor-pointer"
          >
            Explore Private Collection
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => {
            const isConfirmed = booking.status === 'confirmed';

            return (
              <div
                key={booking.id}
                className={`bg-white rounded-xl border overflow-hidden smooth-shadow transition-all relative ${
                  isConfirmed ? 'border-stone-200' : 'border-stone-100 opacity-65'
                }`}
              >
                {/* Visual Strip Status banner */}
                <div className={`h-1.5 w-full ${isConfirmed ? 'bg-primary' : 'bg-stone-300'}`}></div>

                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                  <div className="flex gap-4 items-start">
                    {/* Small preview avatar */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-stone-100 shrink-0 hidden sm:block">
                      <img
                        alt={booking.villaName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        src={booking.villaImage}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold">
                          {booking.location}
                        </span>
                        <span
                          className={`font-sans text-[8px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-full ${
                            isConfirmed ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-stone-100 text-stone-600 border border-stone-200'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">{booking.villaName}</h3>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-stone-500">
                        <p>Check-In: <span className="text-stone-800 font-semibold">{booking.checkIn}</span></p>
                        <p>Check-Out: <span className="text-stone-800 font-semibold">{booking.checkOut}</span></p>
                        <p>Stays: <span className="text-stone-800 font-semibold">{booking.nights} nights</span></p>
                        <p>Guests: <span className="text-stone-800 font-semibold">{booking.guests}</span></p>
                      </div>
                    </div>
                  </div>

                  {/* Pricing summary on right & Cancelling triggers */}
                  <div className="flex flex-col md:items-end w-full md:w-auto mt-4 md:mt-0 border-t md:border-t-0 pt-4 md:pt-0 border-stone-100">
                    <span className="font-sans text-[9px] text-stone-400 uppercase tracking-widest block mb-0.5">Total Reservation Cost</span>
                    <span className="font-serif text-xl font-bold text-stone-900 mb-4">${booking.totalPrice.toLocaleString()}</span>

                    {isConfirmed ? (
                      <div className="flex gap-2 w-full md:w-auto">
                        {cancelConfirmId === booking.id ? (
                          <div className="flex items-center gap-2 animate-fade-in bg-red-50 p-2 rounded border border-red-200">
                            <span className="font-sans text-[10px] text-red-900 font-medium">Cancel stay?</span>
                            <button
                              onClick={(e) => handleCancelConfirm(booking.id, e)}
                              className="bg-red-600 text-white font-sans text-[10px] uppercase tracking-wider px-2.5 py-1 rounded cursor-pointer font-bold"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setCancelConfirmId(null);
                              }}
                              className="text-stone-600 hover:text-stone-950 font-sans text-[10px] uppercase tracking-wider px-2.5 py-1 rounded cursor-pointer"
                            >
                              Keep
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={(e) => handleCancelClick(booking.id, e)}
                              className="p-2.5 rounded-lg border border-stone-200/80 hover:bg-red-50 text-stone-600 hover:text-red-500 transition-colors cursor-pointer flex items-center justify-center"
                              title="Cancel Reservation"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                alert(`Sanctuary Pass and Amalfi arrival coordinates compiled successfully for ${booking.firstName}. Download link transmitted to: ${booking.email}`);
                              }}
                              className="bg-stone-800 hover:bg-stone-950 text-white font-sans text-xs uppercase tracking-widest py-2 px-4 rounded transition-all cursor-pointer font-bold inline-flex items-center gap-1 flex-1 md:flex-initial"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-primary-container" />
                              <span>Sanctuary Guide</span>
                            </button>
                          </>
                        )}
                      </div>
                    ) : (
                      <span className="font-sans text-xs text-stone-400 italic">This reservation was cancelled.</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
