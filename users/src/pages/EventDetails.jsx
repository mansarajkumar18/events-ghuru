import React, { useContext, useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlatformContext } from '../context/PlatformContext';
import { calculateCheckoutBreakdown } from '../utils/pricing';
import { downloadEventIcs } from '../utils/qrCode';
import SeatMap from '../components/SeatMap';
import QRCodeSVG from '../components/QRCodeSVG';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    user,
    openAuthModal,
    wishlist,
    toggleWishlist,
    appliedPromoCode,
    addNotification,
  } = useContext(AuthContext);

  const {
    eventsList,
    organizersList,
    promoCodes,
    reviews,
    platformSettings,
    followedOrganizers,
    seatHolds,
    recordRecentEvent,
    toggleFollowOrganizer,
    holdSeats,
    releaseSeatHold,
    completeOrder,
    joinWaitlist,
    submitReview,
  } = useContext(PlatformContext);

  const event = eventsList.find((e) => e.id === id);

  useEffect(() => {
    if (event) recordRecentEvent(event.id);
  }, [event?.id, recordRecentEvent]);

  const organizer = useMemo(
    () =>
      organizersList.find((o) => o.id === event?.organizerId) || {
        id: 'org-default',
        name: event?.organizer || 'EventsGhuru Partner',
        verificationStatus: 'Verified',
        rating: 4.8,
        eventsCount: 50,
      },
    [organizersList, event]
  );

  const isFollowing = followedOrganizers.includes(organizer.id);

  const [selectedSessionId, setSelectedSessionId] = useState(
    event?.sessions?.[0]?.id || ''
  );
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);

  const [selectionMode, setSelectionMode] = useState(
    event?.hasSeating ? 'seats' : 'tier'
  );
  const [selectedTierId, setSelectedTierId] = useState(
    event?.ticketTypes?.[0]?.id || ''
  );
  const [ticketQty, setTicketQty] = useState(1);
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [holdSecondsLeft, setHoldSecondsLeft] = useState(0);

  const [promoInput, setPromoInput] = useState(appliedPromoCode || '');
  const [activePromo, setActivePromo] = useState(() =>
    promoCodes.find(
      (p) => p.code.toUpperCase() === (appliedPromoCode || '').toUpperCase() && p.active
    ) || null
  );
  const [promoFeedback, setPromoFeedback] = useState('');

  const [attendeeName, setAttendeeName] = useState(user?.name || '');
  const [billingEmail, setBillingEmail] = useState(user?.email || '');
  const [billingPhone, setBillingPhone] = useState(user?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isPaying, setIsPaying] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [copiedShare, setCopiedShare] = useState(false);

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [waitlistEmail, setWaitlistEmail] = useState(user?.email || '');
  const [waitlistJoined, setWaitlistJoined] = useState(false);

  useEffect(() => {
    if (event) {
      setSelectedSessionId(event.sessions?.[0]?.id || '');
      setSelectedTierId(event.ticketTypes?.[0]?.id || '');
      setSelectionMode(event.hasSeating ? 'seats' : 'tier');
    }
  }, [event?.id]);

  useEffect(() => {
    if (user) {
      setAttendeeName(user.name);
      setBillingEmail(user.email);
      setBillingPhone(user.phone);
      setWaitlistEmail(user.email);
    }
  }, [user]);

  // Countdown timer for active seat hold
  useEffect(() => {
    if (!event || !isBookingOpen || bookingStep !== 2) return undefined;
    const activeHold = seatHolds[event.id];
    if (!activeHold) return undefined;

    const tick = () => {
      const diff = Math.max(0, Math.floor((activeHold.expiresAt - Date.now()) / 1000));
      setHoldSecondsLeft(diff);
      if (diff <= 0) {
        releaseSeatHold(event.id);
        setSelectedSeatIds([]);
        setBookingStep(1);
        addNotification('Seat Hold Expired', 'Your held seats were released. Please select again.');
      }
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [event?.id, isBookingOpen, bookingStep, seatHolds, releaseSeatHold, addNotification]);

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
  const ticketTypes = event.ticketTypes || [
    {
      id: `${event.id}-default`,
      name: 'General Admission',
      description: 'Standard entry pass',
      price: event.price,
      totalQty: 100,
      soldQty: 20,
      maxPerOrder: 10,
    },
  ];
  const currentTier =
    ticketTypes.find((t) => t.id === selectedTierId) || ticketTypes[0];
  const remainingInTier = Math.max(0, currentTier.totalQty - currentTier.soldQty);

  const selectedSeatsObjects =
    event.seatLayout?.seats.filter((s) => selectedSeatIds.includes(s.id)) || [];
  const seatsTotal =
    selectionMode === 'seats' && event.hasSeating
      ? selectedSeatsObjects.reduce((sum, s) => sum + s.price, 0)
      : null;

  const breakdown = calculateCheckoutBreakdown({
    unitPrice: currentTier.price,
    quantity: ticketQty,
    seatsTotal,
    promo: activePromo,
    eventId: event.id,
    settings: platformSettings,
  });

  const activeSession =
    event.sessions?.find((s) => s.id === selectedSessionId) || event.sessions?.[0];

  const eventReviews = reviews.filter(
    (r) => r.eventId === event.id && r.status === 'Approved'
  );

  const handleToggleSeat = (seat) => {
    setSelectedSeatIds((prev) =>
      prev.includes(seat.id)
        ? prev.filter((idVal) => idVal !== seat.id)
        : [...prev, seat.id]
    );
  };

  const handleSelectBestAvailable = () => {
    if (!event.seatLayout) return;
    const available = event.seatLayout.seats.filter((s) => s.status === 'Available');
    if (available.length === 0) return;
    const desired = Math.min(2, available.length);
    setSelectedSeatIds(available.slice(0, desired).map((s) => s.id));
  };

  const handleApplyPromoCode = (codeStr) => {
    const clean = (codeStr || promoInput).trim().toUpperCase();
    if (!clean) {
      setActivePromo(null);
      setPromoFeedback('');
      return;
    }
    const found = promoCodes.find(
      (p) =>
        p.code.toUpperCase() === clean &&
        p.active &&
        (p.eventId === 'ALL' || p.eventId === event.id) &&
        (!p.maxUses || p.usedCount < p.maxUses)
    );
    if (!found) {
      setActivePromo(null);
      setPromoFeedback('Invalid or expired promo code for this event.');
    } else {
      setActivePromo(found);
      setPromoInput(found.code);
      setPromoFeedback(`Applied ${found.code} (${found.label})`);
    }
  };

  const handleBookingStart = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setIsBookingOpen(true);
    setBookingStep(1);
    setConfirmedBooking(null);
  };

  const handleNextStep = () => {
    if (!billingEmail || !billingPhone || !attendeeName) {
      alert('Please fill in attendee name, email, and phone.');
      return;
    }
    if (selectionMode === 'seats' && event.hasSeating) {
      if (selectedSeatIds.length === 0) {
        alert('Please select at least 1 seat from the venue map.');
        return;
      }
      const res = holdSeats(event.id, selectedSeatIds);
      if (!res.ok) {
        alert(res.error);
        return;
      }
    } else if (remainingInTier < ticketQty) {
      alert('Selected quantity exceeds remaining inventory.');
      return;
    }
    setBookingStep(2);
  };

  const handleCloseBooking = () => {
    if (bookingStep === 2) {
      releaseSeatHold(event.id);
    }
    setIsBookingOpen(false);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      const isSeatBooking = selectionMode === 'seats' && event.hasSeating;
      const tierLabel = isSeatBooking
        ? `${selectedSeatsObjects[0]?.zone || 'Reserved'} Seating`
        : currentTier.name;

      const booked = completeOrder({
        event,
        sessionLabel: activeSession?.label || event.date,
        tierId: currentTier.id,
        tierName: tierLabel,
        quantity: ticketQty,
        seatIds: isSeatBooking ? selectedSeatIds : [],
        breakdown,
        promoCodeUsed: activePromo?.code || '',
        paymentMethod,
        billingEmail,
        billingPhone,
        attendeeName,
      });

      setConfirmedBooking(booked);
      setSelectedSeatIds([]);
      setBookingStep(3);
    }, 1200);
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

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }
    if (!reviewComment.trim()) return;
    submitReview(event.id, reviewRating, reviewComment.trim());
    setReviewComment('');
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="bg-surface dark:bg-surface-dark min-h-screen pb-10 select-none transition-colors">
      {/* 1. HERO SPOTLIGHT BANNER */}
      <div className="relative w-full overflow-hidden bg-surface-dark text-white">
        <div className="absolute inset-0 z-0 opacity-25 blur-3xl scale-125">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/70 to-surface-dark/40 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-margin lg:px-margin-desktop py-8 md:py-12 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 items-center">
          <div className="md:col-span-1 aspect-[4/3] md:aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-surface-dark">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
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
              {event.hasSeating && (
                <span className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-md text-white font-label-badge text-label-badge uppercase tracking-wider flex items-center gap-1">
                  <span className="material-symbols-outlined text-[13px] text-gradient-end">
                    event_seat
                  </span>
                  Seat Selection
                </span>
              )}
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
                  <h4 className="font-label-md text-label-md text-white">Date &amp; Time</h4>
                  <p className="text-white/75">
                    {activeSession?.label || `${event.date} • ${event.time}`}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[20px] text-gradient-end shrink-0 mt-0.5">
                  location_on
                </span>
                <div>
                  <h4 className="font-label-md text-label-md text-white">Location Venue</h4>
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
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleBookingStart}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg shadow-lg shadow-gradient-mid/30 active:scale-95 transition-all flex items-center gap-2 min-h-[44px]"
              >
                <span className="material-symbols-outlined text-[18px]">
                  confirmation_number
                </span>
                <span>
                  {event.price === 0
                    ? 'Register Free'
                    : `Book Tickets • ₹${event.price.toLocaleString('en-IN')} onwards`}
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
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copiedShare ? 'check' : 'share'}
                </span>
                <span>{copiedShare ? 'Copied' : 'Share'}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadEventIcs(event)}
                className="px-4 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center gap-1.5 font-label-sm text-label-sm text-white transition active:scale-95"
              >
                <span className="material-symbols-outlined text-[18px]">event</span>
                <span>Add to Calendar</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PAGE CONTENT DETAILS */}
      <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Organizer Card with Follow */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-4 sm:p-5 rounded-2xl shadow-sm flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-gradient-start to-gradient-end text-white font-headline-sm flex items-center justify-center font-bold shrink-0">
                {organizer.initials || organizer.name[0]}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-label-lg text-label-lg text-on-surface dark:text-white truncate">
                    {organizer.name}
                  </h3>
                  {organizer.verificationStatus === 'Verified' && (
                    <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end">
                      verified
                    </span>
                  )}
                </div>
                <p className="font-body-sm text-body-sm text-text-muted">
                  ★ {organizer.rating} • {organizer.eventsCount}+ events hosted
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleFollowOrganizer(organizer.id, organizer.name)}
              className={`px-4 py-2 rounded-full font-label-sm text-label-sm shrink-0 transition active:scale-95 ${
                isFollowing
                  ? 'bg-primary-fixed text-primary dark:bg-slate-800 dark:text-gradient-end'
                  : 'bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-white hover:bg-surface-container-high'
              }`}
            >
              {isFollowing ? 'Following ✓' : '+ Follow'}
            </button>
          </div>

          {/* Sessions Selector */}
          {event.sessions && event.sessions.length > 0 && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
              <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                <span>Select Session</span>
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {event.sessions.map((sess) => {
                  const active = selectedSessionId === sess.id;
                  return (
                    <button
                      key={sess.id}
                      type="button"
                      onClick={() => setSelectedSessionId(sess.id)}
                      className={`px-4 py-2.5 rounded-xl font-label-sm text-label-sm transition ${
                        active
                          ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                          : 'bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-slate-200'
                      }`}
                    >
                      {sess.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* About & Highlights */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
              <span>About the Event</span>
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 leading-relaxed">
              {event.description}
            </p>
            {event.highlights && (
              <div className="flex flex-wrap gap-2 pt-2">
                {event.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm text-on-surface dark:text-slate-200"
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>
            )}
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

          {/* Venue Seat Map Preview (for Assigned Seating Events) */}
          {event.hasSeating && event.seatLayout && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                  <span>Venue Seat Map Preview</span>
                </h2>
                <button
                  type="button"
                  onClick={handleBookingStart}
                  className="font-label-sm text-label-sm text-primary-container font-bold hover:underline"
                >
                  Select &amp; Book →
                </button>
              </div>
              <SeatMap
                seatLayout={event.seatLayout}
                selectedSeatIds={selectedSeatIds}
                onToggleSeat={handleToggleSeat}
                onSelectBestAvailable={handleSelectBestAvailable}
              />
            </div>
          )}

          {/* Policies & Terms */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-3">
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
              <span>Policies &amp; Terms</span>
            </h2>
            {event.refundPolicy && (
              <div className="p-3 rounded-xl bg-surface-container-low dark:bg-slate-800 font-body-sm text-body-sm text-on-surface dark:text-slate-200 flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary dark:text-gradient-end shrink-0">
                  policy
                </span>
                <span>
                  <strong>Cancellation &amp; Refund:</strong> {event.refundPolicy}
                </span>
              </div>
            )}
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

          {/* Attendee Reviews */}
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
              <span>Reviews &amp; Ratings ({eventReviews.length})</span>
            </h2>

            {eventReviews.length > 0 ? (
              <div className="space-y-3">
                {eventReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3.5 rounded-xl bg-surface-container-low/60 dark:bg-slate-800/70 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md text-on-surface dark:text-white">
                        {rev.userName}
                      </span>
                      <span className="flex items-center gap-0.5 text-rating-gold font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[14px] font-variation-fill">
                          star
                        </span>
                        {rev.rating}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant dark:text-slate-300">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-body-sm text-body-sm text-text-muted">
                No approved reviews yet. Be the first to share your experience!
              </p>
            )}

            <form onSubmit={handleReviewSubmit} className="pt-2 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm text-text-muted">Your Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    className="text-rating-gold"
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] ${
                        star <= reviewRating ? 'font-variation-fill' : 'opacity-40'
                      }`}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Write your feedback (moderated before publishing)..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-surface-container-low dark:bg-slate-800 rounded-full font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shrink-0"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Sticky Booking & Tier Inventory Widget */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-md space-y-4 sticky top-20">
            <div className="flex justify-between items-center pb-3 border-b border-border-subtle dark:border-slate-800">
              <span className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                Starting Price
              </span>
              <span className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                {event.price === 0 ? 'FREE' : `₹${event.price.toLocaleString('en-IN')}`}{' '}
                {event.price > 0 && (
                  <span className="font-body-sm text-body-sm font-normal text-text-muted">
                    onwards
                  </span>
                )}
              </span>
            </div>

            {/* Live Ticket Tiers Summary */}
            <div className="space-y-2">
              {ticketTypes.map((tier) => {
                const left = Math.max(0, tier.totalQty - tier.soldQty);
                return (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container-low/70 dark:bg-slate-800/70"
                  >
                    <div>
                      <p className="font-label-md text-label-md text-on-surface dark:text-white">
                        {tier.name}
                      </p>
                      <p className="font-label-badge text-label-badge text-text-muted">
                        {left === 0 ? 'Sold Out' : `${left} left`}
                      </p>
                    </div>
                    <span className="font-label-lg text-label-lg text-primary-container font-bold">
                      {tier.price === 0 ? 'Free' : `₹${tier.price.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleBookingStart}
              className="w-full py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md shadow-gradient-mid/25 active:scale-[0.98] transition-all min-h-[48px]"
            >
              {event.hasSeating ? 'Select Seats & Book' : 'Select Tickets & Book'}
            </button>

            {/* Waitlist Box if any tier is sold out */}
            {ticketTypes.some((t) => t.totalQty - t.soldQty <= 0) && (
              <div className="p-3.5 rounded-2xl bg-surface-container-low dark:bg-slate-800 space-y-2">
                <p className="font-label-sm text-label-sm text-on-surface dark:text-white">
                  Tier Sold Out? Join Priority Waitlist
                </p>
                {waitlistJoined ? (
                  <p className="font-body-sm text-body-sm text-emerald-600 dark:text-emerald-400">
                    ✓ Added to waitlist! We&apos;ll alert you if tickets open.
                  </p>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="Email for alert"
                      className="flex-1 px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-slate-900 font-body-sm text-body-sm"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        joinWaitlist(event.id, 'General Admission', waitlistEmail);
                        setWaitlistJoined(true);
                      }}
                      className="px-3 py-1.5 rounded-full bg-surface-dark text-white font-label-sm text-label-sm"
                    >
                      Join
                    </button>
                  </div>
                )}
              </div>
            )}

            <p className="font-body-sm text-body-sm text-center text-text-muted">
              Instant e-ticket with dynamic QR code
            </p>
          </div>
        </div>
      </div>

      {/* 3. BOOKING MODAL */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dark/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-2xl bg-surface-container-lowest dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[92vh]">
            {/* Modal Header */}
            <div className="p-5 bg-surface-container-low dark:bg-slate-800 flex justify-between items-center shrink-0">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                  {bookingStep === 1 && 'Step 1: Select Tickets / Seats'}
                  {bookingStep === 2 && 'Step 2: Fee Breakdown & Payment'}
                  {bookingStep === 3 && 'Step 3: Tickets Confirmed!'}
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted truncate max-w-[280px] sm:max-w-none">
                  {event.title} • {activeSession?.label || event.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {bookingStep === 2 && selectionMode === 'seats' && event.hasSeating && (
                  <span className="px-3 py-1 rounded-full bg-rating-gold/20 text-tertiary dark:text-amber-300 font-label-sm text-label-sm flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">timer</span>
                    Hold: {formatTimer(holdSecondsLeft)}
                  </span>
                )}
                {bookingStep !== 3 && (
                  <button
                    type="button"
                    onClick={handleCloseBooking}
                    className="w-9 h-9 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 flex items-center justify-center text-on-surface-variant dark:text-slate-300 transition"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                )}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto no-scrollbar flex-1 space-y-5">
              {bookingStep === 1 && (
                <div className="space-y-5">
                  {event.hasSeating && (
                    <div className="flex p-1 rounded-full bg-surface-container-low dark:bg-slate-800">
                      <button
                        type="button"
                        onClick={() => setSelectionMode('seats')}
                        className={`flex-1 py-2 rounded-full font-label-sm text-label-sm transition ${
                          selectionMode === 'seats'
                            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white shadow-sm'
                            : 'text-text-muted'
                        }`}
                      >
                        Interactive Seat Map
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectionMode('tier')}
                        className={`flex-1 py-2 rounded-full font-label-sm text-label-sm transition ${
                          selectionMode === 'tier'
                            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white shadow-sm'
                            : 'text-text-muted'
                        }`}
                      >
                        Quick Tier Pass
                      </button>
                    </div>
                  )}

                  {selectionMode === 'seats' && event.hasSeating ? (
                    <div className="space-y-3">
                      <SeatMap
                        seatLayout={event.seatLayout}
                        selectedSeatIds={selectedSeatIds}
                        heldSeatIds={seatHolds[event.id]?.seatIds || []}
                        onToggleSeat={handleToggleSeat}
                        onSelectBestAvailable={handleSelectBestAvailable}
                      />
                      {selectedSeatsObjects.length > 0 && (
                        <div className="p-3 rounded-2xl bg-primary-fixed/40 dark:bg-slate-800 flex items-center justify-between">
                          <span className="font-label-sm text-label-sm text-on-surface dark:text-white">
                            Selected: {selectedSeatsObjects.map((s) => s.id).join(', ')}
                          </span>
                          <span className="font-label-lg text-label-lg text-primary-container font-bold">
                            ₹{seatsTotal?.toLocaleString('en-IN')}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2.5">
                        <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                          Select Ticket Type
                        </h4>
                        <div className="space-y-2.5">
                          {ticketTypes.map((tier) => {
                            const left = Math.max(0, tier.totalQty - tier.soldQty);
                            const soldOut = left === 0;
                            return (
                              <button
                                key={tier.id}
                                type="button"
                                disabled={soldOut}
                                onClick={() => setSelectedTierId(tier.id)}
                                className={`w-full p-4 rounded-2xl text-left flex justify-between items-center transition ${
                                  soldOut
                                    ? 'opacity-50 cursor-not-allowed bg-surface-container-low'
                                    : currentTier.id === tier.id
                                    ? 'bg-primary-fixed/40 dark:bg-slate-800 ring-2 ring-gradient-mid'
                                    : 'bg-surface-container-low/60 dark:bg-slate-800/50 hover:bg-surface-container-low'
                                }`}
                              >
                                <div>
                                  <h5 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                                    {tier.name}
                                  </h5>
                                  <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                                    {tier.description} •{' '}
                                    {soldOut ? 'Sold Out' : `${left} available`}
                                  </p>
                                </div>
                                <span className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                                  {tier.price === 0
                                    ? 'FREE'
                                    : `₹${tier.price.toLocaleString('en-IN')}`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-between items-center py-3 border-y border-border-subtle dark:border-slate-800">
                        <div>
                          <h4 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                            Ticket Quantity
                          </h4>
                          <p className="font-body-sm text-body-sm text-text-muted">
                            Max {currentTier.maxPerOrder || 10} passes per order
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setTicketQty((q) => Math.max(1, q - 1))}
                            className="w-9 h-9 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center font-bold text-on-surface dark:text-white"
                          >
                            -
                          </button>
                          <span className="font-headline-sm text-headline-sm text-on-surface dark:text-white w-5 text-center font-bold">
                            {ticketQty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setTicketQty((q) =>
                                Math.min(currentTier.maxPerOrder || 10, remainingInTier, q + 1)
                              )
                            }
                            className="w-9 h-9 rounded-full bg-surface-container-high dark:bg-slate-800 flex items-center justify-center font-bold text-on-surface dark:text-white"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Attendee & Checkout Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="font-label-badge text-label-badge text-text-muted uppercase">
                        Attendee Name
                      </label>
                      <input
                        type="text"
                        value={attendeeName}
                        onChange={(e) => setAttendeeName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                      />
                    </div>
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
                  {/* Transparent Fee & Tax Breakdown */}
                  <div className="bg-surface-container-low dark:bg-slate-800 p-4 rounded-2xl space-y-2.5 font-body-sm text-body-sm">
                    <h4 className="font-label-sm text-label-sm text-on-surface dark:text-white uppercase tracking-wider pb-2 border-b border-surface-container-high dark:border-slate-700">
                      Price &amp; Fee Breakdown
                    </h4>
                    <div className="flex justify-between text-on-surface-variant dark:text-slate-300">
                      <span>
                        {selectionMode === 'seats' && event.hasSeating
                          ? `Seats (${selectedSeatIds.join(', ')})`
                          : `${currentTier.name} × ${ticketQty}`}
                      </span>
                      <span>₹{breakdown.subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    {breakdown.discount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                        <span>Promo Discount ({activePromo?.code})</span>
                        <span>-₹{breakdown.discount.toLocaleString('en-IN')}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-text-muted">
                      <span>
                        Convenience Fee ({platformSettings.convenienceFeePercent}%)
                      </span>
                      <span>₹{breakdown.convenienceFee.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex justify-between text-text-muted">
                      <span>GST on Fee ({platformSettings.gstPercent}%)</span>
                      <span>₹{breakdown.gst.toLocaleString('en-IN')}</span>
                    </div>

                    <div className="flex justify-between pt-2 border-t border-surface-container-high dark:border-slate-700 font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                      <span>Total Payable</span>
                      <span>₹{breakdown.total.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Promo Code Input */}
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter promo code (e.g. EVENTS20, WEEKEND100)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 px-4 py-2 bg-surface-container-low dark:bg-slate-800 rounded-full font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyPromoCode()}
                        className="px-4 py-2 rounded-full bg-surface-dark dark:bg-white text-white dark:text-surface-dark font-label-sm text-label-sm"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className="font-body-sm text-body-sm text-primary-container">
                        {promoFeedback}
                      </p>
                    )}
                  </div>

                  {/* India-First Payment Methods */}
                  <div className="space-y-2.5">
                    <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                      Select Payment Method
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { id: 'UPI', label: 'UPI / GPay', icon: 'qr_code_scanner' },
                        { id: 'Card', label: 'Cards', icon: 'credit_card' },
                        { id: 'NetBanking', label: 'NetBanking', icon: 'account_balance' },
                        { id: 'Wallet', label: 'Wallets', icon: 'account_balance_wallet' },
                      ].map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`p-3 rounded-2xl text-center font-label-sm text-label-sm flex flex-col items-center gap-1 transition ${
                            paymentMethod === pm.id
                              ? 'bg-primary-fixed/40 dark:bg-slate-800 text-primary dark:text-gradient-end ring-2 ring-gradient-mid'
                              : 'bg-surface-container-low dark:bg-slate-800/50 text-on-surface dark:text-slate-300'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            {pm.icon}
                          </span>
                          <span>{pm.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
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
                      Tickets Issued Successfully!
                    </h4>
                    <p className="font-body-sm text-body-sm text-text-muted mt-1">
                      Booking Ref: <strong className="font-mono">{confirmedBooking.bookingCode}</strong> • Sent to{' '}
                      <strong>{billingEmail}</strong>
                    </p>
                  </div>

                  <div className="space-y-3 text-left">
                    {(confirmedBooking.tickets || []).map((t, idx) => (
                      <div
                        key={t.ticketId}
                        className="p-4 rounded-2xl bg-surface-container-low dark:bg-slate-800 flex items-center justify-between gap-4"
                      >
                        <div>
                          <span className="font-label-badge text-label-badge text-primary-container uppercase">
                            Ticket {idx + 1} • {t.tierName}
                          </span>
                          <p className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                            Seat {t.seatLabel}
                          </p>
                          <p className="font-mono text-xs text-text-muted">{t.ticketId}</p>
                        </div>
                        <div className="p-2 rounded-xl bg-white shadow-xs">
                          <QRCodeSVG value={t.qrToken} size={76} />
                        </div>
                      </div>
                    ))}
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
                      Estimated Total (incl. fees)
                    </span>
                    <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                      ₹{breakdown.total.toLocaleString('en-IN')}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg flex items-center gap-1 shadow-md active:scale-95 transition min-h-[44px]"
                  >
                    <span>Proceed to Checkout</span>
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
                    onClick={() => {
                      releaseSeatHold(event.id);
                      setBookingStep(1);
                    }}
                    className="px-5 py-2.5 rounded-full bg-surface-container-lowest dark:bg-slate-900 font-label-md text-label-md text-on-surface dark:text-white shadow-xs transition min-h-[44px]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handlePayment}
                    disabled={isPaying}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg flex items-center justify-center min-w-[150px] min-h-[44px] shadow-md disabled:opacity-50 transition"
                  >
                    {isPaying ? (
                      <span className="flex items-center gap-1.5">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Confirming...</span>
                      </span>
                    ) : (
                      <span>
                        {breakdown.total === 0
                          ? 'Confirm Free Ticket'
                          : `Pay ₹${breakdown.total.toLocaleString('en-IN')}`}
                      </span>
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
                  View My Tickets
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
