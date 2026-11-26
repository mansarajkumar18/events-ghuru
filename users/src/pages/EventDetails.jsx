import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { events } from '../data/eventsData';
import { Calendar, MapPin, Share2, Heart, Award, Clock, Star, ShieldAlert, CheckCircle, ShieldCheck, CreditCard, ChevronRight } from 'lucide-react';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, openAuthModal, wishlist, toggleWishlist, addBooking } = useContext(AuthContext);
  
  const event = events.find((e) => e.id === id);

  // States for Booking Flow Modal
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1); // 1: Select tickets/tiers, 2: Checkout details/payment, 3: Success Confirmation
  const [selectedTier, setSelectedTier] = useState('General'); // 'VIP' | 'Premium' | 'General'
  const [ticketQty, setTicketQty] = useState(1);
  const [couponApplied, setCouponApplied] = useState(false);
  const [billingEmail, setBillingEmail] = useState(user?.email || '');
  const [billingPhone, setBillingPhone] = useState(user?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'Card'
  const [isPaying, setIsPaying] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Sync billing email if user logs in during flow
  useEffect(() => {
    if (user) {
      setBillingEmail(user.email);
      setBillingPhone(user.phone);
    }
  }, [user]);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold">Event Not Found</h2>
        <p className="text-slate-400">The event you are looking for does not exist or has ended.</p>
        <Link to="/" className="inline-block px-5 py-2 text-white brand-gradient rounded-xl font-bold">Back to Home</Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(event.id);

  // Dynamic pricing calculations
  const prices = {
    General: event.price,
    Premium: Math.round(event.price * 1.8),
    VIP: Math.round(event.price * 3.5),
  };

  const getSubtotal = () => prices[selectedTier] * ticketQty;
  const getDiscount = () => (couponApplied ? Math.round(getSubtotal() * 0.2) : 0);
  const getTotal = () => getSubtotal() - getDiscount();

  const handleBookingStart = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setIsBookingOpen(true);
    setBookingStep(1);
  };

  const handleNextStep = () => {
    if (bookingStep === 1) {
      if (!billingEmail || !billingPhone) {
        // Simple regex check or presence check
        alert('Please fill in checkout details.');
        return;
      }
      setBookingStep(2);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaying(true);
    // Simulate transaction delay
    setTimeout(() => {
      setIsPaying(false);
      const bookedData = addBooking({
        eventId: event.id,
        eventTitle: event.title,
        eventImage: event.image,
        eventDate: event.date,
        eventTime: event.time,
        eventVenue: event.venue,
        ticketsCount: ticketQty,
        seatTier: `${selectedTier} Pass`,
        totalPrice: getTotal()
      });
      setConfirmedBooking(bookedData);
      setBookingStep(3);
    }, 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Event link copied to clipboard!');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 transition duration-300 min-h-screen pb-16 select-none">
      
      {/* 1. HERO SPOTLIGHT BACKGROUND (Blurred overlay matching BookMyShow) */}
      <div className="relative w-full overflow-hidden bg-slate-900 text-white border-b border-slate-800">
        {/* Background Blurred Image */}
        <div className="absolute inset-0 z-0 opacity-20 blur-3xl scale-125">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        </div>
        {/* Spotlight content container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-8 items-center">
          {/* Left Poster Image */}
          <div className="md:col-span-1 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-950">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          </div>
          
          {/* Right Event Meta */}
          <div className="md:col-span-3 space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              {event.promoted && (
                <span className="bg-rose-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded shadow">
                  Promoted
                </span>
              )}
              <span className="bg-white/10 backdrop-blur text-brand-orange-light text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border border-white/10">
                {event.category}
              </span>
              <div className="flex items-center gap-1 bg-amber-500/10 backdrop-blur border border-amber-500/20 text-amber-400 px-2 py-0.5 rounded text-xs font-bold">
                ★ {event.rating} <span className="text-[10px] text-slate-400 font-normal">({event.reviews})</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight leading-tight">
              {event.title}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <Calendar size={18} className="text-brand-orange-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">Date & Time</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{event.date}</p>
                  <p className="text-xs text-slate-400">{event.time}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin size={18} className="text-brand-orange-light shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">Location Venue</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{event.venue}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-xl p-3 w-fit">
              <div className="flex items-center gap-1.5 pr-4 border-r border-white/10">
                <Clock size={14} className="text-slate-400" />
                <span>{event.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 pr-4 border-r border-white/10">
                <Award size={14} className="text-slate-400" />
                <span>{event.ageLimit}</span>
              </div>
              <div>
                <span>{event.language}</span>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleBookingStart}
                className="px-6 py-3 rounded-xl font-bold text-white brand-gradient hover:brand-gradient-hover hover:scale-[1.02] active:scale-[0.98] transition shadow-md shadow-brand-orange/20"
              >
                Book Tickets - ₹{event.price.toLocaleString('en-IN')} onwards
              </button>
              <button
                onClick={() => toggleWishlist(event.id)}
                className="p-3 border border-white/20 hover:border-brand-orange text-white rounded-xl transition"
                title="Wishlist"
              >
                <Heart size={18} className={isWishlisted ? 'fill-rose-500 text-rose-500' : ''} />
              </button>
              <button
                onClick={handleShare}
                className="p-3 border border-white/20 hover:border-brand-orange text-white rounded-xl transition"
                title="Share Event"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PAGE CONTENT DETAILS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: About & Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* About section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">
              About the Event
            </h2>
            <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-400 leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Artist Lineup */}
          {event.artists && event.artists.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">
                Artists & Performers
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {event.artists.map((artist, idx) => (
                  <div key={idx} className="text-center space-y-2">
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-16 h-16 rounded-full mx-auto object-cover ring-2 ring-brand-orange/20"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{artist.name}</h4>
                      <p className="text-[10px] text-slate-400">{artist.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Terms & Conditions */}
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">
              Terms & Conditions
            </h2>
            <ul className="list-disc pl-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              {event.terms.map((term, index) => (
                <li key={index}>{term}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Sticky Booking Widget & Details */}
        <div className="lg:col-span-1 space-y-6">
          {/* Ticket Booking Card Widget */}
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-4 sticky top-16">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-450 uppercase">Ticket Price</span>
              <span className="text-xl font-black text-slate-850 dark:text-slate-100">
                ₹{event.price.toLocaleString('en-IN')}{' '}
                <span className="text-xs font-normal text-slate-400">onwards</span>
              </span>
            </div>
            
            <div className="space-y-3.5 text-xs">
              <div className="flex gap-2.5 items-center">
                <Calendar size={14} className="text-brand-orange shrink-0" />
                <span>{event.date}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Clock size={14} className="text-brand-orange shrink-0" />
                <span>{event.time}</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <MapPin size={14} className="text-brand-orange shrink-0 mt-0.5" />
                <span className="text-slate-500 dark:text-slate-400">{event.venue}</span>
              </div>
            </div>

            <button
              onClick={handleBookingStart}
              className="w-full py-3 text-white font-extrabold rounded-xl brand-gradient hover:brand-gradient-hover hover:scale-[1.01] active:scale-[0.99] transition shadow-md shadow-brand-orange/15"
            >
              Select Seats & Book
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-2">
              Instant booking confirmation with dynamic QR code ticket
            </p>
          </div>
        </div>
      </div>

      {/* 3. BOOKING PROCESS MODAL/OVERLAY */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-slate-100">
                  {bookingStep === 1 && 'Select Tickets'}
                  {bookingStep === 2 && 'Checkout & Payment'}
                  {bookingStep === 3 && 'Booking Successful!'}
                </h3>
                <p className="text-[11px] text-slate-450 truncate max-w-[280px] sm:max-w-none">{event.title}</p>
              </div>
              {bookingStep !== 3 && (
                <button
                  onClick={() => setIsBookingOpen(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto premium-scrollbar flex-1 space-y-6">
              
              {/* STEP 1: SELECT TIER & QUANTITY */}
              {bookingStep === 1 && (
                <div className="space-y-6">
                  {/* Tier Selection list */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Ticket Type</h4>
                    <div className="space-y-3">
                      {Object.keys(prices).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className={`w-full p-4 rounded-xl border text-left flex justify-between items-center transition ${
                            selectedTier === tier
                              ? 'border-brand-orange bg-brand-orange/5 text-brand-orange ring-1 ring-brand-orange'
                              : 'border-slate-200 dark:border-slate-700 hover:border-brand-orange/45 hover:bg-slate-50 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div>
                            <h5 className="text-sm font-bold text-slate-800 dark:text-slate-100">{tier} Admission</h5>
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              {tier === 'VIP' && 'Front row seating + free beverages'}
                              {tier === 'Premium' && 'Middle zone premium sound views'}
                              {tier === 'General' && 'Standard standard seating pass'}
                            </p>
                          </div>
                          <span className="text-sm font-black text-slate-800 dark:text-white">
                            ₹{prices[tier].toLocaleString('en-IN')}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex justify-between items-center py-4 border-t border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Ticket Quantity</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Max 10 passes per booking</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setTicketQty(q => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                      >
                        -
                      </button>
                      <span className="text-sm font-bold text-slate-800 dark:text-white w-4 text-center">{ticketQty}</span>
                      <button
                        onClick={() => setTicketQty(q => Math.min(10, q + 1))}
                        className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Checkout inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Email Address</label>
                      <input
                        type="email"
                        value={billingEmail}
                        onChange={(e) => setBillingEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-450 uppercase">Phone Number</label>
                      <input
                        type="tel"
                        value={billingPhone}
                        onChange={(e) => setBillingPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: SUMMARY & MOCK PAYMENT */}
              {bookingStep === 2 && (
                <div className="space-y-6">
                  {/* Detailed Invoice Summary */}
                  <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3 text-xs">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider pb-2 border-b border-slate-200/50 dark:border-slate-700/50">
                      Booking Summary
                    </h4>
                    <div className="flex justify-between text-slate-600 dark:text-slate-400">
                      <span>{selectedTier} Pass (₹{prices[selectedTier]} × {ticketQty})</span>
                      <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer font-semibold text-brand-orange">
                        <input
                          type="checkbox"
                          checked={couponApplied}
                          onChange={(e) => setCouponApplied(e.target.checked)}
                          className="w-4 h-4 rounded border-slate-350 text-brand-orange"
                        />
                        <span>Apply Coupon (EVENTS20)</span>
                      </label>
                      {couponApplied && <span className="font-bold text-emerald-500">-₹{getDiscount().toLocaleString('en-IN')}</span>}
                    </div>

                    <div className="flex justify-between pt-2 border-t border-slate-200/50 dark:border-slate-700/50 font-extrabold text-sm text-slate-850 dark:text-white">
                      <span>Total Amount</span>
                      <span>₹{getTotal().toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Payment Method</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('UPI')}
                        className={`p-3 rounded-xl border text-center font-bold text-xs flex flex-col items-center gap-1.5 transition ${
                          paymentMethod === 'UPI'
                            ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-xl">📱</span>
                        <span>UPI / Google Pay</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('Card')}
                        className={`p-3 rounded-xl border text-center font-bold text-xs flex flex-col items-center gap-1.5 transition ${
                          paymentMethod === 'Card'
                            ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <CreditCard size={18} />
                        <span>Credit / Debit Card</span>
                      </button>
                    </div>
                  </div>

                  {/* Simulated Card inputs */}
                  {paymentMethod === 'Card' && (
                    <div className="space-y-3 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50 animate-fade-in text-xs">
                      <div className="space-y-1">
                        <label className="font-semibold text-slate-500">Card Number</label>
                        <input
                          type="text"
                          placeholder="4111 2222 3333 4444"
                          maxLength="19"
                          className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-500">Expiry Date</label>
                          <input
                            type="text"
                            placeholder="MM / YY"
                            maxLength="5"
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-semibold text-slate-500">CVV</label>
                          <input
                            type="password"
                            placeholder="•••"
                            maxLength="3"
                            className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'UPI' && (
                    <div className="space-y-2 bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50 animate-fade-in text-xs">
                      <label className="font-semibold text-slate-500 block">UPI Virtual ID</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="username@ybl"
                          className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                        />
                        <button type="button" className="px-3 bg-slate-200 dark:bg-slate-700 font-bold rounded-xl hover:bg-slate-300">
                          Verify
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: BOOKING SUCCESS CONFIRMATION */}
              {bookingStep === 3 && confirmedBooking && (
                <div className="space-y-6 text-center">
                  <div className="w-14 h-14 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto text-2xl animate-bounce-slow">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-850 dark:text-white">Enjoy Your Event!</h4>
                    <p className="text-xs text-slate-400 mt-1">
                      We've emailed your tickets to <strong className="text-slate-650 dark:text-slate-200">{billingEmail}</strong>.
                    </p>
                  </div>

                  {/* Premium Ticket Card with Barcode/QR Code mock */}
                  <div className="bg-slate-50 dark:bg-slate-850 border border-slate-200/50 dark:border-slate-750 p-5 rounded-2xl max-w-sm mx-auto shadow space-y-4">
                    <div className="flex justify-between items-start border-b border-slate-200/50 dark:border-slate-700/50 pb-3">
                      <div className="text-left">
                        <span className="text-[9px] font-bold text-brand-orange uppercase">{event.category}</span>
                        <h5 className="text-xs font-black text-slate-850 dark:text-white line-clamp-1">{event.title}</h5>
                        <p className="text-[10px] text-slate-400 mt-0.5">{event.date} | {event.time}</p>
                      </div>
                      <div className="bg-slate-200 dark:bg-slate-700 px-2 py-1 rounded text-[9px] font-extrabold text-slate-800 dark:text-slate-200">
                        {confirmedBooking.seatTier}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs text-left">
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Quantity</span>
                        <p className="font-extrabold text-slate-700 dark:text-slate-300">{confirmedBooking.ticketsCount} Ticket(s)</p>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase">Booking ID</span>
                        <p className="font-extrabold text-slate-700 dark:text-slate-300 font-mono">{confirmedBooking.bookingCode}</p>
                      </div>
                    </div>

                    {/* Barcode/QR Code Mock */}
                    <div className="bg-white p-3 rounded-xl border border-slate-200/30 flex flex-col items-center gap-1.5 shadow-sm max-w-[180px] mx-auto select-none">
                      {/* Simulated Barcode */}
                      <div className="flex gap-[2px] items-center h-10 w-full overflow-hidden justify-center bg-slate-900 px-3 py-1.5 rounded">
                        {[...Array(24)].map((_, i) => (
                          <div
                            key={i}
                            className="bg-white h-full"
                            style={{ width: `${(i % 3 === 0 ? 3 : (i % 2 === 0 ? 1 : 2))}px` }}
                          ></div>
                        ))}
                      </div>
                      <span className="text-[9px] font-bold font-mono tracking-widest text-slate-600 uppercase">
                        {confirmedBooking.bookingCode}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
              {bookingStep === 1 && (
                <>
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-semibold">Total Price</span>
                    <h4 className="text-sm font-extrabold text-slate-850 dark:text-white">
                      ₹{getTotal().toLocaleString('en-IN')}
                    </h4>
                  </div>
                  <button
                    onClick={handleNextStep}
                    className="px-6 py-2 bg-brand-orange hover:bg-brand-red text-white text-xs font-bold rounded-xl flex items-center gap-1 transition shadow"
                  >
                    <span>Proceed to Pay</span>
                    <ChevronRight size={14} />
                  </button>
                </>
              )}

              {bookingStep === 2 && (
                <>
                  <button
                    onClick={() => setBookingStep(1)}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold rounded-xl transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePayment}
                    disabled={isPaying}
                    className="px-6 py-2 brand-gradient hover:brand-gradient-hover text-white text-xs font-bold rounded-xl flex items-center justify-center min-w-[120px] transition disabled:opacity-50 shadow"
                  >
                    {isPaying ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                        <span>Verifying...</span>
                      </span>
                    ) : (
                      <span>Pay ₹{getTotal().toLocaleString('en-IN')}</span>
                    )}
                  </button>
                </>
              )}

              {bookingStep === 3 && (
                <button
                  onClick={() => {
                    setIsBookingOpen(false);
                    navigate('/dashboard');
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-950 text-white text-xs font-bold rounded-xl text-center transition"
                >
                  View Bookings Dashboard
                </button>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default EventDetails;
