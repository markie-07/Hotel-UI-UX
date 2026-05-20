import React, { useState } from 'react';
import { ArrowLeft, User, CreditCard, Lock, Sparkles, ShieldAlert, CheckCircle2, Loader2 } from 'lucide-react';
import { Villa, Booking } from '../types';

interface CheckoutViewProps {
  villa: Villa;
  bookingDetails: {
    checkIn: string;
    checkOut: string;
    guests: number;
    chefAddon: boolean;
    spaAddon: boolean;
    nights: number;
  };
  onBack: () => void;
  onConfirmBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => void;
}

export default function CheckoutView({
  villa,
  bookingDetails,
  onBack,
  onConfirmBooking,
}: CheckoutViewProps) {
  // Guest inputs
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Billing inputs
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Processing triggers
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Costs
  const nights = bookingDetails.nights;
  const baseCost = villa.pricePerNight * nights;
  const chefCost = bookingDetails.chefAddon ? 350 * nights : 0;
  const spaCost = bookingDetails.spaAddon ? 250 * bookingDetails.guests : 0;
  const conciergeFee = 150;
  const taxes = Math.round((baseCost + chefCost + spaCost) * 0.12);
  const totalPrice = baseCost + chefCost + spaCost + conciergeFee + taxes;

  // Formatting helpers on typing
  const handleCardNumberChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(' '));
    } else {
      setCardNumber(v);
    }
  };

  const handleExpiryChange = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      setExpiry(`${v.slice(0, 2)}/${v.slice(2, 4)}`);
    } else {
      setExpiry(v);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!firstName || !lastName || !email || !phone || !cardName || !cardNumber || !expiry || !cvv) {
      setValidationError('Please complete all guest and billing details before booking.');
      return;
    }

    if (cardNumber.replace(/\s/g, '').length < 16) {
      setValidationError('Please enter a valid 16-digit card number.');
      return;
    }

    setIsProcessing(true);

    // Simulate luxury server-side authorization request
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      onConfirmBooking({
        villaId: villa.id,
        villaName: villa.name,
        villaImage: villa.mainImage,
        location: villa.location,
        checkIn: bookingDetails.checkIn,
        checkOut: bookingDetails.checkOut,
        guests: `${bookingDetails.guests} Guests`,
        nights,
        pricePerNight: villa.pricePerNight,
        conciergeFee,
        taxes,
        totalPrice,
        firstName,
        lastName,
        email,
        phone,
        specialRequests,
      });
    }, 2400);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Forms */}
        <div className="lg:col-span-7 space-y-12 animate-fade-in [animation-delay:0.1s]">
          {/* Top Return Trigger */}
          <div>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-primary hover:text-stone-900 transition-colors mb-6 font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sanctuary Explorer</span>
            </button>
            <h1 className="font-serif text-3xl md:text-5xl text-stone-900 font-bold mb-2">Complete Reservation</h1>
            <p className="font-sans text-stone-500 text-sm">Please finalize your details to guarantee immediate reservation access.</p>
          </div>

          {validationError && (
            <div className="bg-amber-50 text-amber-900 text-xs px-4 py-3 rounded border border-amber-200 flex items-center gap-2 font-semibold">
              <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Guest Details Section */}
            <section className="bg-white p-8 rounded-xl shadow-sm border border-stone-200/55">
              <h2 className="font-serif text-xl text-stone-950 font-bold mb-6 flex items-center gap-3">
                <User className="w-5 h-5 text-primary" /> Guest Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="firstName">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    placeholder="Jane"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="minimal-input font-sans text-sm text-stone-800"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    placeholder="Doe"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="minimal-input font-sans text-sm text-stone-800"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="jane.doe@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="minimal-input font-sans text-sm text-stone-800"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="minimal-input font-sans text-sm text-stone-800"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="requests">Special Requests (Optional)</label>
                <textarea
                  id="requests"
                  rows={2}
                  placeholder="Dietary requirements, transport wishes, early landing arrangements..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="minimal-input font-sans text-sm text-stone-800 resize-none"
                />
              </div>
            </section>

            {/* Payment Section */}
            <section className="bg-white p-8 rounded-xl shadow-sm border border-stone-200/55">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-serif text-xl text-stone-950 font-bold flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-primary" /> Billing Information
                </h2>
                <div className="flex items-center gap-1.5 text-stone-400">
                  <Lock className="w-4 h-4 text-primary" />
                  <span className="font-sans text-[10px] uppercase tracking-widest font-bold">Secure SSL</span>
                </div>
              </div>

              <div className="flex flex-col mb-6">
                <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="cardName">Name on Card</label>
                <input
                  id="cardName"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="minimal-input font-sans text-sm text-stone-800"
                />
              </div>
              <div className="flex flex-col mb-6">
                <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="cardNumber">Card Number</label>
                <input
                  id="cardNumber"
                  type="text"
                  required
                  maxLength={19}
                  placeholder="4000 1234 5678 9010"
                  value={cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  className="minimal-input font-sans text-sm text-stone-800 tracking-wider"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="expiry">Expiry Date</label>
                  <input
                    id="expiry"
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => handleExpiryChange(e.target.value)}
                    className="minimal-input font-sans text-sm text-stone-800"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="font-sans text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-2" htmlFor="cvv">CVV</label>
                  <input
                    id="cvv"
                    type="password"
                    required
                    maxLength={4}
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/[^0-9]/gi, ''))}
                    className="minimal-input font-sans text-sm text-stone-800 password-mask"
                  />
                </div>
              </div>
            </section>

            {/* Click Trigger */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-primary hover:bg-primary-dark text-white py-4 px-8 rounded-lg font-sans text-xs uppercase tracking-widest font-bold hover:-translate-y-0.5 transition-all duration-300 shadow-md flex items-center justify-center gap-2 active:scale-98 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Luxury Authorization...</span>
                  </>
                ) : (
                  <>
                    <span>Complete Reservation Booking</span>
                  </>
                )}
              </button>
              <p className="text-center font-sans text-[10px] text-stone-400 mt-4 flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-stone-500" />
                Your data security is fully guaranteed by top level encrypted standards.
              </p>
            </div>
          </form>
        </div>

        {/* Right Column: Pricing Sidebar Summary */}
        <div className="lg:col-span-5 animate-fade-in [animation-delay:0.2s]">
          <div className="sticky top-24 bg-white rounded-xl overflow-hidden shadow-md border border-stone-200">
            {/* Header Mini image */}
            <div className="h-44 relative bg-stone-900">
              <img
                alt={villa.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
                src={villa.mainImage}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="font-sans text-[9px] uppercase tracking-widest text-primary-container block mb-1">
                  {villa.location}
                </span>
                <h3 className="font-serif text-xl font-bold">{villa.name}</h3>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Check In / Out stays overview */}
              <div className="flex justify-between items-center pb-4 border-b border-stone-100">
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold block mb-1">Check-In</span>
                  <p className="font-sans text-xs font-bold text-stone-800">{bookingDetails.checkIn}</p>
                </div>
                <div className="w-px h-8 bg-stone-200"></div>
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold block mb-1">Check-Out</span>
                  <p className="font-sans text-xs font-bold text-stone-800">{bookingDetails.checkOut}</p>
                </div>
                <div className="w-px h-8 bg-stone-200"></div>
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold block mb-1">Nights</span>
                  <p className="font-sans text-xs font-bold text-stone-800">{nights} stays</p>
                </div>
              </div>

              {/* Custom specs */}
              <div className="space-y-1 text-xs text-stone-500">
                <p className="flex justify-between">
                  <span>Capacity Requested:</span>
                  <span className="text-stone-800 font-semibold">{bookingDetails.guests} Guests</span>
                </p>
                {bookingDetails.chefAddon && (
                  <p className="flex justify-between text-stone-700 font-medium">
                    <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-primary" /> Michelin Head Culinary Chef</span>
                    <span className="text-stone-800">Enabled</span>
                  </p>
                )}
                {bookingDetails.spaAddon && (
                  <p className="flex justify-between text-stone-700 font-medium">
                    <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-primary" /> Absolute Wellness Spa Access</span>
                    <span className="text-stone-800">Enabled</span>
                  </p>
                )}
              </div>

              {/* Full breakdown */}
              <div className="space-y-3 pt-4 border-t border-stone-100 text-xs text-stone-500">
                <div className="flex justify-between">
                  <span>Base Accommodation cost</span>
                  <span>${baseCost.toLocaleString()}</span>
                </div>
                {bookingDetails.chefAddon && (
                  <div className="flex justify-between text-stone-600">
                    <span>Chef Package Addition</span>
                    <span>${chefCost.toLocaleString()}</span>
                  </div>
                )}
                {bookingDetails.spaAddon && (
                  <div className="flex justify-between text-stone-600">
                    <span>Spa Package Addition</span>
                    <span>${spaCost.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Taxes &amp; Local Fees (12%)</span>
                  <span>${taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Curated Concierge Services</span>
                  <span className="text-emerald-700 font-bold uppercase text-[10px]">Complimentary</span>
                </div>
              </div>

              {/* Final sum */}
              <div className="pt-4 border-t border-stone-100 flex justify-between items-end">
                <div>
                  <span className="font-sans text-[10px] text-stone-500 uppercase tracking-widest block font-bold">Total price</span>
                  <span className="font-sans text-[10px] text-stone-400">All local charges included</span>
                </div>
                <span className="font-serif text-2xl font-bold text-stone-900">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
