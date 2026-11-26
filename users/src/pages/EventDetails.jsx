import React, { useContext, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { events } from '../data/eventsData';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    user,
    openAuthModal,
    wishlist,
    toggleWishlist,
    addBooking,
    appliedPromoCode,
    addNotification,
  } = useContext(AuthContext);

  const event = events.find((e) => e.id === id);

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedTier, setSelectedTier] = useState('General');
  const [ticketQty, setTicketQty] = useState(1);
  const [couponApplied, setCouponApplied] = useState(
    appliedPromoCode === 'EVENTS20'
  );
  const [billingEmail, setBillingEmail] = useState(user?.email || '');
  const [billingPhone, setBillingPhone] = useState(user?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isPaying, setIsPaying] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (user) {
      setBillingEmail(user.email);
      setBillingPhone(user.phone);
    }
  }, [user]);

  useEffect(() => {
    if (appliedPromoCode === 'EVENTS20') {
      setCouponApplied(true);
    }
  }, [appliedPromoCode]);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-margin py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[32px]">event_busy</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">
          Event Not Found
        </h2>
        <p className="font-body-md text-body-md text-text-muted">
          The event you are looking for does not exist or has ended.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(event.id);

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
        alert('Please fill in checkout details.');
        return;
      }
      setBookingStep(2);
    }
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaying(true);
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
        totalPrice: getTotal(),
      });
      setConfirmedBooking(bookedData);
      setBookingStep(3);
    }, 1500);
  };

  const handleWishlist = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    toggleWishlist(event.id);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    addNotification('Link Copied', 'Event link copied to clipboard.');
    setTimeout(() => setCopiedShare(false), 2500);
  };

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen pb-10 select-none transition-colors">
      {/* 1. HERO SPOTLIGHT BANNER */}
      <div className="relative w-full overflow-hidden bg-surface-dark text-white">
        <div className="absolute inset-0 z-0 opacity-25 blur-3xl scale-125">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/70 to-surface-dark/40 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-margin lg:px-margin-desktop py-8 md:py-12 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-center">
          <div className="md:col-span-1 aspect-[4/3] md:aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-surface-dark">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-3 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {event.promoted && (
                <span className="px-2.5 py-1 rounded-full bg-badge-promoted text-on-secondary font-label-badge text-label-badge uppercase tracking-wider shadow-sm">
                  Promoted
                </span>
              )}
              <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-gradient-end font-label-badge text-label-badge uppercase tracking-wider">
                {event.category}
              </span>
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-rating-gold/15 text-rating-gold font-label-sm text-label-sm font-bold">
                <span className="material-symbols-outlined text-[14px] font-variation-fill">
                  star
                </span>
                <span>{event.rating}</span>
                <span className="text-white/60 font-normal">({event.reviews})</span>
              </div>
            </div>

            <h1 className="font-headline-xl-mobile sm:font-headline-xl text-headline-xl-mobile sm:text-headline-xl text-white tracking-tight leading-tight">
              {event.title}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-gradient-end shrink-0 mt-0.5">
                  calendar_month
                </span>
                <div>
                  <h4 className="font-label-md text-label-md text-white">
                    Date &amp; Time
                  </h4>
                  <p className="text-white/75">
                    {event.date} • {event.time}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-gradient-end shrink-0 mt-0.5">
                  location_on
                </span>
                <div>
                  <h4 className="font-label-md text-label-md text-white">
                    Location Venue
                  </h4>
                  <p className="text-white/75">{event.venue}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 font-label-sm text-label-sm text-white/90 bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2.5 w-fit">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-gradient-end">
                  schedule
                </span>
                {event.duration}
              </span>
              <span className="text-white/30">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-gradient-end">
                  verified_user
                </span>
                {event.ageLimit}
              </span>
              <span className="text-white/30">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-gradient-end">
                  translate
                </span>
                {event.language}
              </span>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleBookingStart}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg shadow-lg shadow-gradient-mid/30 active:scale-95 transition-all flex items-center gap-2 min-h-[44px]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  confirmation_number
                </span>
                <span>
                  Book Tickets • ₹{event.price.toLocaleString('en-IN')} onwards
                </span>
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition active:scale-90"
                title="Save Event"
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isWishlisted ? 'text-badge-promoted font-variation-fill' : 'text-white'
                  }`}
                >
                  favorite
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="px-4 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center gap-1.5 font-label-sm text-label-sm text-white transition active:scale-95"
                title="Share Event"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copiedShare ? 'check' : 'share'}
                </span>
                <span>{copiedShare ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PAGE CONTENT DETAILS */}
      <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* About */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
              <span>About the Event</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Artists */}
          {event.artists && event.artists.length > 0 && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
              <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                <span>Artists &amp; Performers</span>
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {event.artists.map((artist, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-surface-container-low/60 dark:bg-slate-800/70 text-center space-y-2"
                  >
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="w-16 h-16 rounded-full mx-auto object-cover ring-2 ring-primary-fixed-dim"
                    />
                    <div>
                      <h4 className="font-label-md text-label-md text-on-surface dark:text-white font-bold">
                        {artist.name}
                      </h4>
                      <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                        {artist.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Terms */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
              <span>Terms &amp; Conditions</span>
            </h2>
            <ul className="space-y-2 font-body-sm text-body-sm text-text-muted dark:text-slate-400">
              {event.terms.map((term, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end shrink-0 mt-0.5">
                    check_circle
                  </span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Booking Widget */}
        <div className="lg:col-span-1">
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-md space-y-4 sticky top-20">
            <div className="flex justify-between items-center pb-3 border-b border-border-subtle dark:border-slate-800">
              <span className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                Ticket Price
              </span>
              <span className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                ₹{event.price.toLocaleString('en-IN')}{' '}
                <span className="font-body-sm text-body-sm font-normal text-text-muted">
                  onwards
                </span>
              </span>
            </div>

            <div className="space-y-3 font-body-sm text-body-sm text-on-surface dark:text-slate-300">
              <div className="flex gap-2.5 items-center">
                <span className="material-symbols-outlined text-[18px] text-primary dark:text-gradient-end">
                  calendar_month
                </span>
                <span>{event.date}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <span className="material-symbols-outlined text-[18px] text-primary dark:text-gradient-end">
                  schedule
                </span>
                <span>{event.time}</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <span className="material-symbols-outlined text-[18px] text-primary dark:text-gradient-end shrink-0">
                  location_on
                </span>
                <span className="text-text-muted dark:text-slate-400">
                  {event.venue}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBookingStart}
              className="w-full py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md shadow-gradient-mid/25 active:scale-[0.98] transition-all min-h-[48px]"
            >
              Select Seats &amp; Book
            </button>
            <p className="font-body-sm text-body-sm text-center text-text-muted">
              Instant e-ticket with dynamic QR code
            </p>
          </div>
        </div>
      </div>

      {/* 3. BOOKING MODAL */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dark/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-surface-container-lowest dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="p-5 bg-surface-container-low dark:bg-slate-800 flex justify-between items-center shrink-0">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                  {bookingStep === 1 && 'Select Tickets'}
                  {bookingStep === 2 && 'Checkout & Payment'}
                  {bookingStep === 3 && 'Booking Successful!'}
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted truncate max-w-[280px] sm:max-w-none">
                  {event.title}
                </p>
              </div>
              {bookingStep !== 3 && (
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="w-9 h-9 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 flex items-center justify-center text-on-surface-variant dark:text-slate-300 transition"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto no-scrollbar flex-1 space-y-5">
              {bookingStep === 1 && (
                <div className="space-y-5">
                  <div className="space-y-2.5">
                    <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                      Select Ticket Type
                    </h4>
                    <div className="space-y-2.5">
                      {Object.keys(prices).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setSelectedTier(tier)}
                          className={`w-full p-4 rounded-2xl text-left flex justify-between items-center transition ${
                            selectedTier === tier
                              ? 'bg-primary-fixed/40 dark:bg-slate-800 ring-2 ring-gradient-mid'
                              : 'bg-surface-container-low/60 dark:bg-slate-800/50 hover:bg-surface-container-low'
                          }`}
                        >
                          <div>
                            <h5 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                              {tier} Admission
                            </h5>
                            <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                              {tier === 'VIP' && 'Front row seating + free beverages'}
                              {tier === 'Premium' && 'Middle zone premium stage views'}
                              {tier === 'General' && 'Standard auditorium pass'}
                            </p>
                          </div>
                          <span className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                            ₹{prices[tier].toLocaleString('en-IN')}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex justify-between items-center py-4 border-y border-border-subtle dark:border-slate-800">
                    <div>
                      <h4 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                        Ticket Quantity
                      </h4>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        Max 10 passes per booking
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                        className="w-9 h-9 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center font-bold text-on-surface dark:text-white active:scale-90 transition"
                      >
                        -
                      </button>
                      <span className="font-headline-sm text-headline-sm text-on-surface dark:text-white w-5 text-center font-bold">
                        {ticketQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTicketQty((q) => Math.min(10, q + 1))}
                        className="w-9 h-9 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center font-bold text-on-surface dark:text-white active:scale-90 transition"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Checkout Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-label-badge text-label-badge text-text-muted uppercase">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={billingEmail}
                        onChange={(e) => setBillingEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-label-badge text-label-badge text-text-muted uppercase">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={billingPhone}
                        onChange={(e) => setBillingPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                      />
                    </div>
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-5">
                  <div className="bg-surface-container-low dark:bg-slate-800 p-4 rounded-2xl space-y-3 font-body-sm text-body-sm">
                    <h4 className="font-label-sm text-label-sm text-on-surface dark:text-white uppercase tracking-wider pb-2 border-b border-surface-container-high dark:border-slate-700">
                      Booking Summary
                    </h4>
                    <div className="flex justify-between text-on-surface-variant dark:text-slate-300">
                      <span>
                        {selectedTier} Pass (₹{prices[selectedTier]} × {ticketQty})
                      </span>
                      <span>₹{getSubtotal().toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 cursor-pointer font-label-sm text-label-sm text-primary-container">
                        <input
                          type="checkbox"
                          checked={couponApplied}
                          onChange={(e) => setCouponApplied(e.target.checked)}
                          className="w-4 h-4 rounded accent-gradient-mid"
                        />
                        <span>Apply Coupon (EVENTS20)</span>
                      </label>
                      {couponApplied && (
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          -₹{getDiscount().toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-between pt-2 border-t border-surface-container-high dark:border-slate-700 font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                      <span>Total Amount</span>
                      <span>₹{getTotal().toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-2.5">
                    <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                      Select Payment Method
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('UPI')}
                        className={`p-3.5 rounded-2xl text-center font-label-sm text-label-sm flex flex-col items-center gap-1.5 transition ${
                          paymentMethod === 'UPI'
                            ? 'bg-primary-fixed/40 dark:bg-slate-800 text-primary dark:text-gradient-end ring-2 ring-gradient-mid'
                            : 'bg-surface-container-low dark:bg-slate-800/50 text-on-surface dark:text-slate-300'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[22px]">
                          qr_code_scanner
                        </span>
                        <span>UPI / Google Pay</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('Card')}
                        className={`p-3.5 rounded-2xl text-center font-label-sm text-label-sm flex flex-col items-center gap-1.5 transition ${
                          paymentMethod === 'Card'
                            ? 'bg-primary-fixed/40 dark:bg-slate-800 text-primary dark:text-gradient-end ring-2 ring-gradient-mid'
                            : 'bg-surface-container-low dark:bg-slate-800/50 text-on-surface dark:text-slate-300'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[22px]">
                          credit_card
                        </span>
                        <span>Credit / Debit Card</span>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'Card' && (
                    <div className="space-y-3 bg-surface-container-low dark:bg-slate-800 p-4 rounded-2xl animate-fade-in font-body-sm text-body-sm">
                      <div className="space-y-1">
                        <label className="font-label-sm text-label-sm text-text-muted">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="4111 2222 3333 4444"
                          maxLength="19"
                          className="w-full px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="font-label-sm text-label-sm text-text-muted">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            placeholder="MM / YY"
                            maxLength="5"
                            className="w-full px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-label-sm text-label-sm text-text-muted">
                            CVV
                          </label>
                          <input
                            type="password"
                            placeholder="•••"
                            maxLength="3"
                            className="w-full px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'UPI' && (
                    <div className="space-y-2 bg-surface-container-low dark:bg-slate-800 p-4 rounded-2xl animate-fade-in font-body-sm text-body-sm">
                      <label className="font-label-sm text-label-sm text-text-muted block">
                        UPI Virtual ID
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="username@ybl"
                          className="flex-1 px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                        />
                        <button
                          type="button"
                          className="px-4 py-2 bg-surface-container-high dark:bg-slate-700 font-label-sm text-label-sm rounded-xl"
                        >
                          Verify
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {bookingStep === 3 && confirmedBooking && (
                <div className="space-y-5 text-center">
                  <div className="w-14 h-14 bg-emerald-500/15 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <span className="material-symbols-outlined text-[30px]">
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                      Enjoy Your Event!
                    </h4>
                    <p className="font-body-sm text-body-sm text-text-muted mt-1">
                      We&apos;ve sent your tickets to{' '}
                      <strong className="text-on-surface dark:text-white">
                        {billingEmail}
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="bg-surface-container-low dark:bg-slate-800 p-5 rounded-2xl max-w-sm mx-auto shadow-sm space-y-4">
                    <div className="flex justify-between items-start border-b border-surface-container-high dark:border-slate-700 pb-3">
                      <div className="text-left">
                        <span className="font-label-badge text-label-badge text-primary-container uppercase">
                          {event.category}
                        </span>
                        <h5 className="font-label-lg text-label-lg text-on-surface dark:text-white line-clamp-1">
                          {event.title}
                        </h5>
                        <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                          {event.date} • {event.time}
                        </p>
                      </div>
                      <span className="bg-surface-container-high dark:bg-slate-700 px-2 py-1 rounded-full font-label-badge text-label-badge text-on-surface dark:text-white shrink-0">
                        {confirmedBooking.seatTier}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-left font-body-sm text-body-sm">
                      <div>
                        <span className="font-label-badge text-label-badge text-text-muted uppercase">
                          Quantity
                        </span>
                        <p className="font-label-lg text-label-lg text-on-surface dark:text-white">
                          {confirmedBooking.ticketsCount} Ticket(s)
                        </p>
                      </div>
                      <div>
                        <span className="font-label-badge text-label-badge text-text-muted uppercase">
                          Booking ID
                        </span>
                        <p className="font-label-lg text-label-lg text-on-surface dark:text-white font-mono">
                          {confirmedBooking.bookingCode}
                        </p>
                      </div>
                    </div>

                    {/* Barcode Mock */}
                    <div className="bg-white p-3 rounded-xl flex flex-col items-center gap-1.5 shadow-xs max-w-[200px] mx-auto">
                      <div className="flex gap-[2px] items-center h-10 w-full overflow-hidden justify-center bg-surface-dark px-3 py-1.5 rounded">
                        {[...Array(24)].map((_, i) => (
                          <div
                            key={i}
                            className="bg-white h-full"
                            style={{
                              width: `${
                                i % 3 === 0 ? 3 : i % 2 === 0 ? 1 : 2
                              }px`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="font-label-badge text-label-badge font-mono tracking-widest text-on-surface uppercase">
                        {confirmedBooking.bookingCode}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-surface-container-low dark:bg-slate-800 flex justify-between items-center shrink-0">
              {bookingStep === 1 && (
                <>
                  <div className="text-left">
                    <span className="font-label-badge text-label-badge text-text-muted uppercase block">
                      Total Price
                    </span>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                      ₹{getTotal().toLocaleString('en-IN')}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg flex items-center gap-1 shadow-md active:scale-95 transition min-h-[44px]"
                  >
                    <span>Proceed to Pay</span>
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>
                </>
              )}

              {bookingStep === 2 && (
                <>
                  <button
                    type="button"
                    onClick={() => setBookingStep(1)}
                    className="px-5 py-2.5 rounded-full bg-surface-container-lowest dark:bg-slate-900 font-label-md text-label-md text-on-surface dark:text-white shadow-xs transition min-h-[44px]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={isPaying}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg flex items-center justify-center min-w-[140px] min-h-[44px] shadow-md disabled:opacity-50 transition"
                  >
                    {isPaying ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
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
                  type="button"
                  onClick={() => {
                    setIsBookingOpen(false);
                    navigate('/dashboard?tab=bookings');
                  }}
                  className="w-full py-3 rounded-full bg-surface-dark dark:bg-white text-white dark:text-surface-dark font-label-lg text-label-lg text-center transition min-h-[44px]"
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
