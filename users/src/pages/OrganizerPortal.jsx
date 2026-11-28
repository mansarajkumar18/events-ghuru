import React, { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlatformContext } from '../context/PlatformContext';
import { cities } from '../data/eventsData';
import { buildSeatLayout } from '../data/seedData';
import { downloadCsv } from '../utils/qrCode';
import SeatMap from '../components/SeatMap';

const WIZARD_STEPS = [
  '1. Basic',
  '2. Media',
  '3. Schedule',
  '4. Venue',
  '5. Ticketing',
  '6. Seating',
  '7. Policies',
  '8. Marketing',
  '9. Preview',
  '10. Publish',
];

const DEFAULT_WIZARD = {
  id: '',
  title: '',
  category: 'Live Concerts',
  description: '',
  image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000',
  date: '15 Aug, 2026',
  time: '7:00 PM',
  duration: '3h 00m',
  timezone: 'IST (UTC+05:30)',
  venueType: 'Physical',
  city: 'Chennai',
  venue: 'Music Academy, Chennai',
  ageLimit: 'All Ages',
  language: 'English & Tamil',
  refundPolicy: 'Full refund up to 48 hours before event start.',
  termsText: 'Carry valid photo ID.\nE-tickets required at entry gate.',
  hasSeating: true,
  seatLayout: buildSeatLayout({ basePrice: 499 }),
  ticketTypes: [
    {
      id: `t-${Date.now()}-1`,
      name: 'General Admission',
      description: 'Standard entry pass',
      price: 499,
      totalQty: 150,
      soldQty: 0,
      maxPerOrder: 10,
    },
    {
      id: `t-${Date.now()}-2`,
      name: 'VIP Lounge',
      description: 'Front zone + hospitality',
      price: 1499,
      totalQty: 40,
      soldQty: 0,
      maxPerOrder: 4,
    },
  ],
  promoCode: '',
  promoPercent: 15,
};

const OrganizerPortal = () => {
  const { bookings } = useContext(AuthContext);
  const {
    eventsList,
    organizersList,
    promoCodes,
    platformSettings,
    upsertEvent,
    updateEventStatus,
    upsertOrganizer,
    createPromoCode,
    togglePromoActive,
    checkInTicket,
    requestBookingRefund,
  } = useContext(PlatformContext);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedOrgId, setSelectedOrgId] = useState(organizersList[0]?.id || 'org-bms');

  // Wizard state
  const [wizardStep, setWizardStep] = useState(0);
  const [wizard, setWizard] = useState(DEFAULT_WIZARD);
  const [builderPaint, setBuilderPaint] = useState('Reserved');

  // Check-in scanner state
  const [scanEventId, setScanEventId] = useState('ev-chennai-2');
  const [scanInput, setScanInput] = useState('');
  const [scanResult, setScanResult] = useState(null);

  // Promo form state
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoType, setNewPromoType] = useState('percent');
  const [newPromoVal, setNewPromoVal] = useState(15);

  const activeOrg = useMemo(
    () => organizersList.find((o) => o.id === selectedOrgId) || organizersList[0],
    [organizersList, selectedOrgId]
  );

  // Onboarding form state synced when switching org
  const [orgForm, setOrgForm] = useState(() => ({ ...activeOrg }));

  const handleSelectOrg = (idVal) => {
    setSelectedOrgId(idVal);
    const found = organizersList.find((o) => o.id === idVal);
    if (found) setOrgForm({ ...found });
  };

  // All events (filterable or full organizer portfolio)
  const orgEvents = eventsList;
  const publishedCount = orgEvents.filter((e) => e.status === 'Published').length;

  const totalInventorySold = orgEvents.reduce(
    (sum, ev) =>
      sum + (ev.ticketTypes || []).reduce((tSum, t) => tSum + (t.soldQty || 0), 0),
    0
  );
  const totalInventoryRemaining = orgEvents.reduce(
    (sum, ev) =>
      sum +
      (ev.ticketTypes || []).reduce(
        (tSum, t) => tSum + Math.max(0, (t.totalQty || 0) - (t.soldQty || 0)),
        0
      ),
    0
  );

  const validBookings = bookings.filter((b) => b.status !== 'Refunded');
  const grossRevenue = validBookings.reduce((s, b) => s + Number(b.totalPrice || 0), 0);
  const netPayout = validBookings.reduce(
    (s, b) =>
      s +
      Number(
        b.organizerNet ??
          Math.round((b.totalPrice || 0) * (1 - platformSettings.commissionPercent / 100))
      ),
    0
  );

  const allTickets = validBookings.flatMap((b) =>
    (b.tickets || []).map((t) => ({ ...t, booking: b }))
  );
  const checkedInCount = allTickets.filter((t) => t.status === 'Checked In').length;

  // Wizard helpers
  const startNewEventWizard = () => {
    setWizard({
      ...DEFAULT_WIZARD,
      id: `ev-custom-${Date.now()}`,
      seatLayout: buildSeatLayout({ basePrice: 499 }),
    });
    setWizardStep(0);
    setActiveTab('wizard');
  };

  const editExistingEvent = (ev) => {
    setWizard({
      ...DEFAULT_WIZARD,
      ...ev,
      termsText: (ev.terms || []).join('\n'),
      seatLayout: ev.seatLayout || buildSeatLayout({ basePrice: ev.price || 499 }),
    });
    setWizardStep(0);
    setActiveTab('wizard');
  };

  const handleBuilderSeatClick = (seatId, paintState) => {
    setWizard((prev) => ({
      ...prev,
      seatLayout: {
        ...prev.seatLayout,
        seats: prev.seatLayout.seats.map((s) =>
          s.id === seatId ? { ...s, status: paintState } : s
        ),
      },
    }));
  };

  const handleAddTier = () => {
    setWizard((prev) => ({
      ...prev,
      ticketTypes: [
        ...prev.ticketTypes,
        {
          id: `t-${Date.now()}`,
          name: 'Early Bird',
          description: 'Limited discounted pass',
          price: 299,
          totalQty: 50,
          soldQty: 0,
          maxPerOrder: 6,
        },
      ],
    }));
  };

  const handleWizardPublish = (targetStatus) => {
    const finalStatus =
      targetStatus === 'Published' && platformSettings.requireEventModeration
        ? 'Submitted for Review'
        : targetStatus;

    const minPrice = Math.min(
      ...wizard.ticketTypes.map((t) => Number(t.price) || 0)
    );
    const eventId = wizard.id || `ev-custom-${Date.now()}`;

    upsertEvent({
      id: eventId,
      title: wizard.title || 'Untitled Live Event',
      category: wizard.category,
      city: wizard.city,
      date: wizard.date,
      time: wizard.time,
      venue: wizard.venue,
      venueType: wizard.venueType,
      duration: wizard.duration,
      timezone: wizard.timezone,
      language: wizard.language,
      ageLimit: wizard.ageLimit,
      price: minPrice,
      image: wizard.image,
      description: wizard.description || 'Hosted via EventsGhuru Organizer Hub.',
      organizer: activeOrg?.name || 'EventsGhuru Organizer',
      organizerId: activeOrg?.id || 'org-bms',
      rating: '4.8',
      reviews: 'New Event',
      promoted: false,
      isWeekend: true,
      status: finalStatus,
      refundPolicy: wizard.refundPolicy,
      terms: wizard.termsText.split('\n').filter(Boolean),
      hasSeating: wizard.hasSeating,
      seatLayout: wizard.hasSeating ? wizard.seatLayout : null,
      ticketTypes: wizard.ticketTypes,
      sessions: [
        {
          id: `${eventId}-s1`,
          label: `${wizard.date} • ${wizard.time}`,
          date: wizard.date,
          time: wizard.time,
        },
      ],
    });

    if (wizard.promoCode.trim()) {
      createPromoCode({
        code: wizard.promoCode,
        type: 'percent',
        value: Number(wizard.promoPercent) || 15,
        maxDiscount: 500,
        eventId,
        maxUses: 100,
        label: `${wizard.promoPercent}% OFF on ${wizard.title}`,
      });
    }

    setActiveTab('events');
  };

  const handleRunScan = (e) => {
    e.preventDefault();
    const res = checkInTicket(scanEventId, scanInput);
    setScanResult(res);
  };

  const scanEventTickets = allTickets.filter(
    (t) => t.booking.eventId === scanEventId
  );

  const navTabs = [
    { id: 'dashboard', label: 'Overview', icon: 'dashboard' },
    { id: 'events', label: 'My Events', icon: 'event' },
    { id: 'wizard', label: 'Create Event', icon: 'add_circle' },
    { id: 'checkin', label: 'Gate Check-In', icon: 'qr_code_scanner' },
    { id: 'attendees', label: 'Attendees & Payouts', icon: 'groups' },
    { id: 'promos', label: 'Promo Codes', icon: 'redeem' },
    { id: 'onboarding', label: 'KYC & Profile', icon: 'verified_user' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg select-none space-y-6">
      {/* Top Workspace Header */}
      <div className="rounded-3xl bg-surface-dark text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-mid text-white font-label-badge text-label-badge uppercase tracking-wider">
              Organizer Portal
            </span>
            {activeOrg?.verificationStatus === 'Verified' && (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-label-badge text-label-badge uppercase flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">verified</span>
                Verified Host
              </span>
            )}
          </div>
          <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-white font-extrabold mt-1">
            {activeOrg?.name || 'Organizer Workspace'}
          </h1>
          <p className="font-body-sm text-body-sm text-white/70">
            Create events, configure seating &amp; ticket tiers, scan QR passes, and track payouts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedOrgId}
            onChange={(e) => handleSelectOrg(e.target.value)}
            aria-label="Switch organizer account"
            className="px-3.5 py-2 rounded-full bg-white/10 text-white font-label-sm text-label-sm focus:outline-none"
          >
            {organizersList.map((org) => (
              <option key={org.id} value={org.id} className="text-on-surface">
                {org.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={startNewEventWizard}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-white font-label-sm text-label-sm shadow-md flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New Event</span>
          </button>
          <Link
            to="/admin"
            className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-label-sm text-label-sm"
          >
            Admin Console →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar / Mobile Tabs */}
        <aside className="lg:col-span-1">
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:bg-surface-container-lowest lg:dark:bg-slate-900 lg:p-3 lg:rounded-2xl lg:shadow-sm">
            {navTabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full lg:rounded-xl font-label-md text-label-md shrink-0 transition ${
                    active
                      ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest dark:bg-slate-900 lg:bg-transparent text-on-surface dark:text-slate-300 hover:bg-surface-container-low dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="lg:col-span-4 space-y-6">
          {/* 1. DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="space-y-5 animate-fade-in">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: 'Published Events',
                    value: `${publishedCount} / ${orgEvents.length}`,
                    icon: 'event_available',
                    color: 'text-primary',
                  },
                  {
                    label: 'Tickets Sold',
                    value: totalInventorySold.toLocaleString('en-IN'),
                    icon: 'confirmation_number',
                    color: 'text-gradient-mid',
                  },
                  {
                    label: 'Gross Bookings',
                    value: `₹${grossRevenue.toLocaleString('en-IN')}`,
                    icon: 'payments',
                    color: 'text-emerald-600',
                  },
                  {
                    label: 'Net Payout',
                    value: `₹${netPayout.toLocaleString('en-IN')}`,
                    icon: 'account_balance',
                    color: 'text-secondary',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-label-badge text-label-badge text-text-muted uppercase">
                        {kpi.label}
                      </span>
                      <span className={`material-symbols-outlined text-[20px] ${kpi.color}`}>
                        {kpi.icon}
                      </span>
                    </div>
                    <p className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm space-y-3">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                    Inventory &amp; Gate Summary
                  </h3>
                  <div className="space-y-2 font-body-sm text-body-sm">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Available Inventory</span>
                      <span className="font-bold">
                        {totalInventoryRemaining.toLocaleString('en-IN')} passes
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Gate Check-Ins Completed</span>
                      <span className="font-bold text-emerald-600">
                        {checkedInCount} / {allTickets.length} tickets
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Active Promo Codes</span>
                      <span className="font-bold">
                        {promoCodes.filter((p) => p.active).length}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={startNewEventWizard}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-sm text-label-sm"
                    >
                      + Create Event
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('checkin')}
                      className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                    >
                      Open Check-In Scanner
                    </button>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm space-y-3">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                    Recent Bookings
                  </h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                    {bookings.slice(0, 4).map((b) => (
                      <div
                        key={b.id}
                        className="p-2.5 rounded-xl bg-surface-container-low/70 dark:bg-slate-800/70 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-label-md text-label-md text-on-surface dark:text-white truncate">
                            {b.eventTitle}
                          </p>
                          <p className="font-body-sm text-body-sm text-text-muted">
                            {b.bookingCode} • {b.ticketsCount}× {b.seatTier}
                          </p>
                        </div>
                        <span className="font-label-md text-label-md text-primary-container font-bold shrink-0">
                          ₹{b.totalPrice}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. EVENTS LIFECYCLE MANAGEMENT */}
          {activeTab === 'events' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                  Event Lifecycle ({orgEvents.length})
                </h2>
                <button
                  type="button"
                  onClick={startNewEventWizard}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-sm text-label-sm"
                >
                  + Create Event
                </button>
              </div>

              <div className="space-y-3">
                {orgEvents.map((ev) => {
                  const sold = (ev.ticketTypes || []).reduce(
                    (s, t) => s + (t.soldQty || 0),
                    0
                  );
                  const cap = (ev.ticketTypes || []).reduce(
                    (s, t) => s + (t.totalQty || 0),
                    0
                  );
                  return (
                    <div
                      key={ev.id}
                      className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={ev.image}
                          alt={ev.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`px-2 py-0.5 rounded-full font-label-badge text-label-badge uppercase ${
                                ev.status === 'Published'
                                  ? 'bg-emerald-500/15 text-emerald-600'
                                  : ev.status === 'Cancelled'
                                  ? 'bg-error-container text-on-error-container'
                                  : 'bg-rating-gold/20 text-tertiary'
                              }`}
                            >
                              {ev.status || 'Published'}
                            </span>
                            <span className="font-label-badge text-label-badge text-text-muted">
                              {ev.city} • {ev.date}
                            </span>
                          </div>
                          <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold truncate mt-0.5">
                            {ev.title}
                          </h3>
                          <p className="font-body-sm text-body-sm text-text-muted">
                            Sold {sold} / {cap || 100} • From ₹{ev.price}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => editExistingEvent(ev)}
                          className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                        >
                          Edit
                        </button>
                        {ev.status !== 'Published' ? (
                          <button
                            type="button"
                            onClick={() => updateEventStatus(ev.id, 'Published')}
                            className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 font-label-sm text-label-sm"
                          >
                            Publish
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => updateEventStatus(ev.id, 'Draft')}
                            className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                          >
                            Unpublish
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => updateEventStatus(ev.id, 'Postponed')}
                          className="px-3 py-1.5 rounded-full bg-rating-gold/15 text-tertiary font-label-sm text-label-sm"
                        >
                          Postpone
                        </button>
                        <button
                          type="button"
                          onClick={() => updateEventStatus(ev.id, 'Cancelled')}
                          className="px-3 py-1.5 rounded-full bg-error-container/70 text-on-error-container font-label-sm text-label-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. 10-STEP EVENT CREATION WIZARD */}
          {activeTab === 'wizard' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-6 animate-fade-in">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                  Event Creation Wizard
                </h2>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar pt-3">
                  {WIZARD_STEPS.map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setWizardStep(idx)}
                      className={`px-3 py-1.5 rounded-full font-label-badge text-label-badge shrink-0 transition ${
                        wizardStep === idx
                          ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white'
                          : idx < wizardStep
                          ? 'bg-primary-fixed text-primary'
                          : 'bg-surface-container-low dark:bg-slate-800 text-text-muted'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step Panels */}
              {wizardStep === 0 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Event Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Chennai Indie Music Night 2026"
                      value={wizard.title}
                      onChange={(e) => setWizard({ ...wizard, title: e.target.value })}
                      className="w-full px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Category
                    </label>
                    <select
                      value={wizard.category}
                      onChange={(e) => setWizard({ ...wizard, category: e.target.value })}
                      className="w-full px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    >
                      {[
                        'Live Concerts',
                        'Comedy Shows',
                        'Spiritual Events',
                        'Theatre',
                        'Workshops',
                        'Sports Events',
                        'Tech Events',
                        'Conferences',
                        'Food Events',
                        'Family Events',
                      ].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Description
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Describe the experience, lineup, and highlights..."
                      value={wizard.description}
                      onChange={(e) =>
                        setWizard({ ...wizard, description: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Cover / Poster Image URL
                    </label>
                    <input
                      type="url"
                      value={wizard.image}
                      onChange={(e) => setWizard({ ...wizard, image: e.target.value })}
                      className="w-full px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div className="h-52 rounded-2xl overflow-hidden bg-surface-dark">
                    <img
                      src={wizard.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Event Date
                    </label>
                    <input
                      type="text"
                      value={wizard.date}
                      onChange={(e) => setWizard({ ...wizard, date: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Start Time
                    </label>
                    <input
                      type="text"
                      value={wizard.time}
                      onChange={(e) => setWizard({ ...wizard, time: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={wizard.duration}
                      onChange={(e) => setWizard({ ...wizard, duration: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Timezone
                    </label>
                    <input
                      type="text"
                      value={wizard.timezone}
                      onChange={(e) => setWizard({ ...wizard, timezone: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Format
                    </label>
                    <select
                      value={wizard.venueType}
                      onChange={(e) =>
                        setWizard({ ...wizard, venueType: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    >
                      <option value="Physical">Physical Venue</option>
                      <option value="Online">Online Stream</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      City
                    </label>
                    <select
                      value={wizard.city}
                      onChange={(e) => setWizard({ ...wizard, city: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    >
                      {[...cities.main, ...cities.tamilnadu].map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Venue Name &amp; Address
                    </label>
                    <input
                      type="text"
                      value={wizard.venue}
                      onChange={(e) => setWizard({ ...wizard, venue: e.target.value })}
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 4 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-label-lg text-label-lg">Ticket Tiers</h4>
                    <button
                      type="button"
                      onClick={handleAddTier}
                      className="px-3.5 py-1.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm"
                    >
                      + Add Tier
                    </button>
                  </div>
                  {wizard.ticketTypes.map((tier, idx) => (
                    <div
                      key={tier.id}
                      className="p-4 rounded-2xl bg-surface-container-low dark:bg-slate-800 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
                    >
                      <div>
                        <label className="font-label-badge text-label-badge text-text-muted uppercase">
                          Tier Name
                        </label>
                        <input
                          type="text"
                          value={tier.name}
                          onChange={(e) => {
                            const updated = [...wizard.ticketTypes];
                            updated[idx] = { ...tier, name: e.target.value };
                            setWizard({ ...wizard, ticketTypes: updated });
                          }}
                          className="w-full mt-1 px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="font-label-badge text-label-badge text-text-muted uppercase">
                          Price (₹, 0 = Free)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={tier.price}
                          onChange={(e) => {
                            const updated = [...wizard.ticketTypes];
                            updated[idx] = { ...tier, price: Number(e.target.value) };
                            setWizard({ ...wizard, ticketTypes: updated });
                          }}
                          className="w-full mt-1 px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl"
                        />
                      </div>
                      <div>
                        <label className="font-label-badge text-label-badge text-text-muted uppercase">
                          Inventory Qty
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={tier.totalQty}
                          onChange={(e) => {
                            const updated = [...wizard.ticketTypes];
                            updated[idx] = {
                              ...tier,
                              totalQty: Number(e.target.value),
                            };
                            setWizard({ ...wizard, ticketTypes: updated });
                          }}
                          className="w-full mt-1 px-3 py-2 bg-surface-container-lowest dark:bg-slate-900 rounded-xl"
                        />
                      </div>
                      <button
                        type="button"
                        disabled={wizard.ticketTypes.length <= 1}
                        onClick={() =>
                          setWizard({
                            ...wizard,
                            ticketTypes: wizard.ticketTypes.filter((_, i) => i !== idx),
                          })
                        }
                        className="px-3 py-2 rounded-xl bg-error-container text-on-error-container font-label-sm text-label-sm disabled:opacity-40"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {wizardStep === 5 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low dark:bg-slate-800">
                    <div>
                      <h4 className="font-label-lg text-label-lg">
                        Enable Assigned Seating Map
                      </h4>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        Click seats below to mark Organizer Reserved, Blocked, or Available.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={wizard.hasSeating}
                      onChange={(e) =>
                        setWizard({ ...wizard, hasSeating: e.target.checked })
                      }
                      className="w-5 h-5 accent-gradient-mid"
                    />
                  </div>
                  {wizard.hasSeating && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-text-muted">
                          Brush State:
                        </span>
                        {['Available', 'Reserved', 'Blocked'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setBuilderPaint(st)}
                            className={`px-3 py-1 rounded-full font-label-sm text-label-sm ${
                              builderPaint === st
                                ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white'
                                : 'bg-surface-container-low dark:bg-slate-800'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                      <SeatMap
                        mode="builder"
                        seatLayout={wizard.seatLayout}
                        builderPaint={builderPaint}
                        onBuilderSeatClick={handleBuilderSeatClick}
                      />
                    </div>
                  )}
                </div>
              )}

              {wizardStep === 6 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-label-badge text-label-badge text-text-muted uppercase">
                        Age Limit
                      </label>
                      <input
                        type="text"
                        value={wizard.ageLimit}
                        onChange={(e) =>
                          setWizard({ ...wizard, ageLimit: e.target.value })
                        }
                        className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-label-badge text-label-badge text-text-muted uppercase">
                        Languages
                      </label>
                      <input
                        type="text"
                        value={wizard.language}
                        onChange={(e) =>
                          setWizard({ ...wizard, language: e.target.value })
                        }
                        className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Refund Policy
                    </label>
                    <input
                      type="text"
                      value={wizard.refundPolicy}
                      onChange={(e) =>
                        setWizard({ ...wizard, refundPolicy: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Entry Rules &amp; Terms (one per line)
                    </label>
                    <textarea
                      rows="3"
                      value={wizard.termsText}
                      onChange={(e) =>
                        setWizard({ ...wizard, termsText: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 7 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Launch Promo Code (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. LAUNCH15"
                      value={wizard.promoCode}
                      onChange={(e) =>
                        setWizard({ ...wizard, promoCode: e.target.value.toUpperCase() })
                      }
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Discount Percentage (%)
                    </label>
                    <input
                      type="number"
                      min="5"
                      max="80"
                      value={wizard.promoPercent}
                      onChange={(e) =>
                        setWizard({ ...wizard, promoPercent: e.target.value })
                      }
                      className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                    />
                  </div>
                </div>
              )}

              {wizardStep === 8 && (
                <div className="p-5 rounded-2xl bg-surface-container-low dark:bg-slate-800 space-y-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-badge-promoted text-white font-label-badge text-label-badge uppercase">
                    {wizard.category}
                  </span>
                  <h3 className="font-headline-md text-headline-md font-extrabold">
                    {wizard.title || 'Untitled Live Event'}
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    {wizard.date} • {wizard.time} • {wizard.venue} ({wizard.city})
                  </p>
                  <p className="font-body-sm text-body-sm">
                    Tiers: {wizard.ticketTypes.map((t) => `${t.name} (₹${t.price})`).join(', ')} •
                    Seating: {wizard.hasSeating ? 'Assigned Seat Map' : 'General Admission'}
                  </p>
                </div>
              )}

              {wizardStep === 9 && (
                <div className="p-6 rounded-2xl bg-surface-container-low dark:bg-slate-800 text-center space-y-4">
                  <span className="material-symbols-outlined text-[40px] text-gradient-mid">
                    rocket_launch
                  </span>
                  <h3 className="font-headline-md text-headline-md font-extrabold">
                    Ready to Launch?
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted max-w-md mx-auto">
                    {platformSettings.requireEventModeration
                      ? 'Platform moderation is enabled. Publishing will submit this event for Admin approval.'
                      : 'Publish immediately to appear in Attendee Discovery, Search, and Ticket Checkout.'}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleWizardPublish('Draft')}
                      className="px-5 py-2.5 rounded-full bg-surface-container-lowest dark:bg-slate-900 font-label-md text-label-md"
                    >
                      Save as Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWizardPublish('Published')}
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-white font-label-lg text-label-lg shadow-md"
                    >
                      {platformSettings.requireEventModeration
                        ? 'Submit for Review'
                        : 'Publish Event Now'}
                    </button>
                  </div>
                </div>
              )}

              {/* Wizard Footer Navigation */}
              <div className="flex justify-between pt-3 border-t border-border-subtle dark:border-slate-800">
                <button
                  type="button"
                  disabled={wizardStep === 0}
                  onClick={() => setWizardStep((s) => Math.max(0, s - 1))}
                  className="px-5 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm disabled:opacity-40"
                >
                  Previous
                </button>
                {wizardStep < WIZARD_STEPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setWizardStep((s) => Math.min(WIZARD_STEPS.length - 1, s + 1))
                    }
                    className="px-5 py-2 rounded-full bg-surface-dark dark:bg-white text-white dark:text-surface-dark font-label-sm text-label-sm"
                  >
                    Next Step →
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 4. LIVE GATE CHECK-IN SCANNER */}
          {activeTab === 'checkin' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-5 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline-md text-headline-md font-extrabold">
                    Event Gate Check-In Scanner
                  </h2>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    Validate QR tokens or Ticket IDs atomically with duplicate-scan protection
                  </p>
                </div>
                <select
                  value={scanEventId}
                  onChange={(e) => {
                    setScanEventId(e.target.value);
                    setScanResult(null);
                  }}
                  className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                >
                  {eventsList.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title}
                    </option>
                  ))}
                </select>
              </div>

              <form onSubmit={handleRunScan} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  placeholder="Enter Ticket ID (e.g. EGTK-784915-1) or QR Token..."
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full bg-surface-container-low dark:bg-slate-800 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-white font-label-lg text-label-lg flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    qr_code_scanner
                  </span>
                  <span>Validate Entry</span>
                </button>
              </form>

              {scanResult && (
                <div
                  className={`p-4 rounded-2xl flex items-center gap-3 ${
                    scanResult.ok
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[24px]">
                    {scanResult.ok ? 'check_circle' : 'gpp_bad'}
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg uppercase">
                      {scanResult.state}
                    </p>
                    <p className="font-body-sm text-body-sm">{scanResult.message}</p>
                  </div>
                </div>
              )}

              {/* Issued Tickets Quick-Scan List */}
              <div className="space-y-2">
                <h3 className="font-label-sm text-label-sm text-text-muted uppercase">
                  Issued Tickets for Selected Event ({scanEventTickets.length})
                </h3>
                {scanEventTickets.length > 0 ? (
                  <div className="space-y-2">
                    {scanEventTickets.map((t) => (
                      <div
                        key={t.ticketId}
                        className="p-3 rounded-xl bg-surface-container-low dark:bg-slate-800 flex items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-label-md text-label-md font-mono">
                            {t.ticketId} • Seat {t.seatLabel}
                          </p>
                          <p className="font-body-sm text-body-sm text-text-muted">
                            {t.booking.attendeeName || 'Attendee'} • {t.tierName}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-label-badge text-label-badge uppercase ${
                              t.status === 'Checked In'
                                ? 'bg-primary-fixed text-primary'
                                : 'bg-emerald-500/15 text-emerald-600'
                            }`}
                          >
                            {t.status}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setScanInput(t.ticketId);
                              setScanResult(checkInTicket(scanEventId, t.ticketId));
                            }}
                            className="px-3 py-1 rounded-full bg-surface-dark text-white font-label-sm text-label-sm"
                          >
                            Scan
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body-sm text-body-sm text-text-muted">
                    No tickets booked for this event yet. Book a ticket or switch to Zakir Khan Standup (pre-seeded demo tickets).
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 5. ATTENDEES & PAYOUT LEDGER */}
          {activeTab === 'attendees' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-headline-md text-headline-md font-extrabold">
                    Attendees &amp; Settlement Ledger
                  </h2>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    Gross Sales: ₹{grossRevenue.toLocaleString('en-IN')} • Net Payout ({100 - platformSettings.commissionPercent}%): ₹
                    {netPayout.toLocaleString('en-IN')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      'eventsghuru-attendees.csv',
                      bookings.map((b) => ({
                        BookingCode: b.bookingCode,
                        Event: b.eventTitle,
                        Attendee: b.attendeeName || 'Guest',
                        Email: b.billingEmail || '',
                        Tickets: b.ticketsCount,
                        Tier: b.seatTier,
                        GrossTotal: b.totalPrice,
                        Status: b.status,
                      }))
                    )
                  }
                  className="px-4 py-2 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-3.5 rounded-2xl bg-surface-container-low/70 dark:bg-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-label-lg text-label-lg">
                        {b.attendeeName || 'Guest Attendee'} •{' '}
                        <span className="font-mono text-xs text-primary-container">
                          {b.bookingCode}
                        </span>
                      </p>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        {b.eventTitle} • {b.ticketsCount}× {b.seatTier} •{' '}
                        {b.paymentMethod || 'UPI'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-bold">
                        ₹{b.totalPrice}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high dark:bg-slate-700 font-label-badge text-label-badge uppercase">
                        {b.status}
                      </span>
                      {b.status !== 'Refunded' && (
                        <button
                          type="button"
                          onClick={() =>
                            requestBookingRefund(b.id, 'Organizer initiated refund')
                          }
                          className="px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-badge text-label-badge"
                        >
                          Refund
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. PROMO CODES */}
          {activeTab === 'promos' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-5 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Promo Code Manager
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newPromoCode.trim()) return;
                  createPromoCode({
                    code: newPromoCode,
                    type: newPromoType,
                    value: Number(newPromoVal) || 10,
                    maxDiscount: 500,
                    eventId: 'ALL',
                    maxUses: 200,
                    label:
                      newPromoType === 'percent'
                        ? `${newPromoVal}% OFF`
                        : `Flat ₹${newPromoVal} OFF`,
                  });
                  setNewPromoCode('');
                }}
                className="flex flex-wrap gap-2"
              >
                <input
                  type="text"
                  placeholder="Code (e.g. EARLY25)"
                  value={newPromoCode}
                  onChange={(e) => setNewPromoCode(e.target.value.toUpperCase())}
                  className="px-4 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                />
                <select
                  value={newPromoType}
                  onChange={(e) => setNewPromoType(e.target.value)}
                  className="px-3 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                >
                  <option value="percent">Percentage (%)</option>
                  <option value="fixed">Fixed (₹)</option>
                </select>
                <input
                  type="number"
                  min="1"
                  value={newPromoVal}
                  onChange={(e) => setNewPromoVal(e.target.value)}
                  className="w-24 px-3 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-sm text-label-sm"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-sm text-label-sm"
                >
                  Create Promo
                </button>
              </form>

              <div className="space-y-2">
                {promoCodes.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 rounded-2xl bg-surface-container-low/70 dark:bg-slate-800/70 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-label-lg text-label-lg font-mono text-primary-container">
                        {p.code}
                      </p>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        {p.label} • Used {p.usedCount}/{p.maxUses}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => togglePromoActive(p.id)}
                      className={`px-3.5 py-1 rounded-full font-label-badge text-label-badge uppercase ${
                        p.active
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-surface-container-high text-text-muted'
                      }`}
                    >
                      {p.active ? 'Active' : 'Paused'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. ORGANIZER ONBOARDING & KYC */}
          {activeTab === 'onboarding' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                upsertOrganizer(orgForm);
              }}
              className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-4 animate-fade-in"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md font-extrabold">
                  Organizer Onboarding &amp; Payout KYC
                </h2>
                <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary font-label-badge text-label-badge uppercase">
                  {activeOrg?.verificationStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    value={orgForm.name || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Primary City
                  </label>
                  <input
                    type="text"
                    value={orgForm.city || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, city: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={orgForm.email || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    GSTIN / KYC Document ID
                  </label>
                  <input
                    type="text"
                    value={orgForm.kycDoc || ''}
                    onChange={(e) => setOrgForm({ ...orgForm, kycDoc: e.target.value })}
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Bank Payout Account
                  </label>
                  <input
                    type="text"
                    value={orgForm.payoutAccount || ''}
                    onChange={(e) =>
                      setOrgForm({ ...orgForm, payoutAccount: e.target.value })
                    }
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-lg text-label-lg"
              >
                Save Onboarding &amp; KYC Details
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrganizerPortal;
