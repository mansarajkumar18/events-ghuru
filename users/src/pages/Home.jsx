import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { AuthContext } from '../context/AuthContext';
import { PlatformContext } from '../context/PlatformContext';
import EventCard from '../components/EventCard';
import HeroSlider from '../components/HeroSlider';

const Home = () => {
  const { selectedCity, setSelectedCity, setIsLocationModalOpen } = useContext(LocationContext);
  const { appliedPromoCode, setAppliedPromoCode, addNotification } = useContext(AuthContext);
  const { eventsList, organizersList, reviews } = useContext(PlatformContext);
  const navigate = useNavigate();

  const [isCityGridOpen, setIsCityGridOpen] = useState(true);

  const publishedEvents = eventsList.filter(
    (e) => !e.status || e.status === 'Published'
  );
  const cityEvents = publishedEvents.filter(
    (e) => e.city.toLowerCase() === selectedCity.toLowerCase()
  );
  const displayEvents = cityEvents.length > 0 ? cityEvents : publishedEvents;

  const trendingEvents = displayEvents
    .filter((e) => e.promoted || parseFloat(e.rating) >= 4.7)
    .slice(0, 6);

  const cityWeekendEvents = displayEvents.filter((e) => e.isWeekend);
  const weekendEvents = (
    cityWeekendEvents.length > 0
      ? cityWeekendEvents
      : publishedEvents.filter((e) => e.isWeekend)
  ).slice(0, 4);

  const approvedReviews = reviews.filter((r) => r.status === 'Approved').slice(0, 3);

  const vibeCategories = [
    {
      label: 'Comedy',
      category: 'Comedy Shows',
      icon: 'mood',
      bgClass: 'bg-secondary-fixed/50 text-secondary',
    },
    {
      label: 'Concerts',
      category: 'Live Concerts',
      icon: 'headphones',
      bgClass: 'bg-primary-fixed/50 text-primary',
    },
    {
      label: 'Workshops',
      category: 'Workshops',
      icon: 'palette',
      bgClass: 'bg-tertiary-fixed/50 text-tertiary',
    },
    {
      label: 'Sports',
      category: 'Sports Events',
      icon: 'sports_cricket',
      bgClass: 'bg-surface-container-high text-primary-container',
    },
  ];

  const quickCities = [
    { name: 'Chennai', icon: 'location_city' },
    { name: 'Bengaluru', icon: 'domain' },
    { name: 'Mumbai', icon: 'apartment' },
    { name: 'Hyderabad', icon: 'mosque' },
    { name: 'Coimbatore', icon: 'temple_buddhist' },
    { name: 'Madurai', icon: 'explore' },
  ];

  const handleApplyPromo = () => {
    setAppliedPromoCode('EVENTS20');
    addNotification('Promo Applied!', 'Code EVENTS20 (20% OFF) is saved for your next booking.');
  };

  return (
    <div className="max-w-7xl mx-auto flex flex-col w-full pb-10">
      {/* FEATURED HERO SPOTLIGHT BANNER */}
      <section className="px-margin lg:px-margin-desktop mt-space-md">
        <HeroSlider />
      </section>

      {/* OFFERS & VALUE BANNERS */}
      <section className="px-margin lg:px-margin-desktop mt-space-md flex flex-col md:grid md:grid-cols-2 gap-space-sm">
        {/* 20% Discount Offer Card */}
        <div className="relative overflow-hidden rounded-xl bg-surface-container-low dark:bg-slate-900 p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-[24px]">redeem</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-label-badge text-label-badge tracking-wider uppercase text-primary dark:text-gradient-end font-bold">
                  Limited Offer
                </span>
                <span className="px-1.5 py-0.5 rounded bg-surface-container dark:bg-slate-800 text-on-surface-variant dark:text-slate-300 font-label-badge text-label-badge">
                  {selectedCity} Only
                </span>
              </div>
              <p className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold leading-tight mt-0.5">
                Flat 20% OFF First Booking
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className="px-2 py-0.5 rounded bg-surface dark:bg-slate-800 text-primary-container font-label-sm text-label-sm font-bold tracking-wide">
                  EVENTS20
                </span>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="font-label-sm text-label-sm text-primary dark:text-gradient-end underline active:opacity-75"
                >
                  {appliedPromoCode === 'EVENTS20' ? 'Applied ✓' : 'Apply Code'}
                </button>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              handleApplyPromo();
              navigate('/events');
            }}
            className="px-3.5 py-2 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shrink-0 shadow-sm active:scale-95 transition-transform min-h-[44px]"
          >
            Claim
          </button>
        </div>

        {/* Organizer Banner */}
        <div className="rounded-xl bg-surface-dark text-surface-bright p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-surface-container/10 flex items-center justify-center text-gradient-end shrink-0">
              <span className="material-symbols-outlined text-[22px]">campaign</span>
            </div>
            <div>
              <span className="font-label-badge text-label-badge text-gradient-end uppercase tracking-widest font-extrabold">
                Organizer Hub
              </span>
              <p className="font-label-lg text-label-lg font-bold text-white leading-tight">
                Host &amp; Sell Tickets Instantly
              </p>
              <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 leading-tight mt-0.5">
                Reach 1.5M+ active event-goers
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/organizer')}
            className="px-3.5 py-2 rounded-full bg-white text-surface-dark font-label-sm text-label-sm font-bold shrink-0 hover:bg-surface-warm active:scale-95 transition-all min-h-[44px]"
          >
            Join Free →
          </button>
        </div>
      </section>

      {/* TRUST & VALUE PROPOSITIONS */}
      <section className="px-margin lg:px-margin-desktop mt-space-md">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-xs bg-surface-container-lowest dark:bg-slate-900 p-3 rounded-xl shadow-sm">
          <div className="flex items-center gap-2 p-1.5">
            <span className="material-symbols-outlined text-[20px] text-gradient-mid">
              verified
            </span>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                100% Genuine
              </span>
              <span className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                Verified Organizers
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-1.5">
            <span className="material-symbols-outlined text-[20px] text-primary dark:text-gradient-end">
              qr_code_2
            </span>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                Instant E-Ticket
              </span>
              <span className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                Direct to WhatsApp/SMS
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-1.5">
            <span className="material-symbols-outlined text-[20px] text-secondary">
              security
            </span>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                Secure Pay
              </span>
              <span className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                UPI, Cards, NetBanking
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 p-1.5">
            <span className="material-symbols-outlined text-[20px] text-rating-gold">
              support_agent
            </span>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                24/7 Support
              </span>
              <span className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                Dedicated concierge
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TRENDING EVENTS */}
      <section className="mt-space-lg">
        <div className="px-margin lg:px-margin-desktop flex items-center justify-between mb-space-sm">
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold tracking-tight">
                Trending in {selectedCity}
              </h2>
              <span className="w-2 h-2 rounded-full bg-badge-promoted animate-ping" />
            </div>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
              Hottest experiences handpicked for you
            </p>
          </div>
          <Link
            to="/events"
            className="font-label-sm text-label-sm text-primary-container font-bold flex items-center gap-0.5 hover:underline min-h-[44px]"
          >
            <span>View All</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </Link>
        </div>

        {/* Horizontal Swipe Event Cards */}
        <div className="flex gap-space-sm overflow-x-auto no-scrollbar px-margin lg:px-margin-desktop pb-2">
          {(trendingEvents.length > 0 ? trendingEvents : displayEvents).map((event) => (
            <EventCard key={event.id} event={event} variant="trending" />
          ))}
        </div>
      </section>

      {/* POPULAR CATEGORIES QUICK GRID */}
      <section className="px-margin lg:px-margin-desktop mt-space-lg">
        <div className="flex items-center justify-between mb-space-sm">
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold tracking-tight">
            Explore by Vibe
          </h2>
          <span className="font-label-sm text-label-sm text-text-muted dark:text-slate-400">
            400+ Live Now
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
          {vibeCategories.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                navigate(`/events?category=${encodeURIComponent(item.category)}`)
              }
              className="flex flex-col items-center gap-1.5 p-3 sm:p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm hover:shadow-md active:scale-95 transition-all text-center"
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${item.bgClass}`}
              >
                <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface dark:text-white font-bold">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* WEEKEND SPECIALS CURATED SECTION */}
      <section className="px-margin lg:px-margin-desktop mt-space-lg">
        <div className="flex items-center justify-between mb-space-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[20px]">weekend</span>
            </div>
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold tracking-tight">
                Weekend Specials
              </h2>
              <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                {selectedCity} this Sat &amp; Sun
              </p>
            </div>
          </div>
          <Link
            to="/events?date=Weekend"
            className="font-label-sm text-label-sm text-primary dark:text-gradient-end font-bold hover:underline min-h-[44px] flex items-center"
          >
            Explore →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
          {weekendEvents.map((event) => (
            <EventCard key={event.id} event={event} variant="compact" />
          ))}
        </div>
      </section>

      {/* VERIFIED ORGANIZERS ROW */}
      <section className="mt-space-lg">
        <div className="px-margin lg:px-margin-desktop flex items-center justify-between mb-space-sm">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold tracking-tight">
              Featured Organizers
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
              Top verified agencies &amp; hosts
            </p>
          </div>
          <span className="material-symbols-outlined text-[20px] text-primary dark:text-gradient-end">
            verified_user
          </span>
        </div>

        <div className="flex gap-space-sm overflow-x-auto no-scrollbar px-margin lg:px-margin-desktop pb-1">
          {organizersList.map((org, idx) => {
            const badgeColors = [
              'bg-gradient-to-tr from-gradient-start to-gradient-end',
              'bg-surface-dark',
              'bg-primary',
              'bg-secondary',
            ];
            return (
              <div
                key={org.id}
                className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm shrink-0"
              >
                <div
                  className={`w-9 h-9 rounded-xl ${
                    badgeColors[idx % badgeColors.length]
                  } flex items-center justify-center text-white font-headline-sm text-headline-sm font-bold`}
                >
                  {org.initials}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <p className="font-label-sm text-label-sm text-on-surface dark:text-white font-bold">
                      {org.name}
                    </p>
                    {org.verificationStatus === 'Verified' && (
                      <span className="material-symbols-outlined text-[14px] text-primary dark:text-gradient-end">
                        check_circle
                      </span>
                    )}
                  </div>
                  <p className="font-body-sm text-body-sm text-rating-gold font-semibold">
                    ★ {org.rating} • {org.eventsCount} events
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ORGANIZER SPECIAL PROMO CARD */}
      <section className="px-margin lg:px-margin-desktop mt-space-lg">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gradient-start via-gradient-mid to-gradient-end p-5 sm:p-8 text-on-primary shadow-lg shadow-gradient-mid/20">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-xl">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white font-label-badge text-label-badge uppercase tracking-wider w-max font-extrabold">
                Special Promo
              </span>
              <h3 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg font-extrabold text-white leading-tight">
                Register as an Organizer &amp; Sell Tickets Instantly!
              </h3>
              <p className="font-body-sm text-body-sm text-white/90 leading-relaxed">
                Enjoy 0% platform charges for your first 3 listed events. List music concerts, startup meetups, or standup comedy in 5 mins.
              </p>
            </div>
            <div className="pt-1 md:pt-0 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/organizer')}
                className="w-full md:w-auto px-6 py-3 rounded-full bg-white text-gradient-mid font-label-lg text-label-lg font-bold shadow-md hover:bg-surface-warm active:scale-[0.98] transition-all min-h-[48px]"
              >
                Become an Organizer
              </button>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-white/10 pointer-events-none blur-xl" />
        </div>
      </section>

      {/* TESTIMONIALS & USER REVIEWS */}
      <section className="px-margin lg:px-margin-desktop mt-space-lg">
        <div className="text-center mb-space-sm">
          <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold tracking-tight">
            Event-Goer Love
          </h2>
          <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
            Real stories from 200,000+ happy attendees
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
          {approvedReviews.map((t, idx) => (
            <div
              key={t.id || idx}
              className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col justify-between gap-2"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-rating-gold">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`material-symbols-outlined text-[16px] ${
                          i < Math.floor(t.rating) ? 'font-variation-fill' : 'opacity-40'
                        }`}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="material-symbols-outlined text-[20px] text-surface-container-highest dark:text-slate-700">
                    format_quote
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant dark:text-slate-300 italic leading-relaxed">
                  “{t.comment}”
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-label-sm text-label-sm font-bold ${
                    idx % 2 === 0
                      ? 'bg-primary-fixed text-primary'
                      : 'bg-secondary-fixed text-secondary'
                  }`}
                >
                  {t.userName[0]}
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm font-bold text-on-surface dark:text-white">
                    {t.userName}
                  </span>
                  <span className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                    {t.city} User
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK CITY SELECTOR ACCORDION */}
      <section className="px-margin lg:px-margin-desktop mt-space-lg">
        <div className="p-4 rounded-2xl bg-surface-container-low dark:bg-slate-900 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[22px] text-primary dark:text-gradient-end">
                near_me
              </span>
              <div>
                <h4 className="font-label-lg text-label-lg font-bold text-on-surface dark:text-white">
                  Change City
                </h4>
                <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400">
                  Currently viewing events in {selectedCity}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="px-3 py-1.5 rounded-full bg-surface-container-high dark:bg-slate-800 text-on-surface dark:text-slate-200 font-label-sm text-label-sm font-semibold active:scale-95 transition-transform"
              >
                All Cities
              </button>
              <button
                type="button"
                onClick={() => setIsCityGridOpen((prev) => !prev)}
                className="px-3 py-1.5 rounded-full bg-surface dark:bg-slate-800 text-primary dark:text-gradient-end font-label-sm text-label-sm font-bold shadow-sm active:scale-95 transition-transform"
              >
                {isCityGridOpen ? 'Collapse' : 'Switch'}
              </button>
            </div>
          </div>

          {isCityGridOpen && (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
              {quickCities.map((city) => {
                const isSelected =
                  selectedCity.toLowerCase() === city.name.toLowerCase();
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setSelectedCity(city.name)}
                    className={`p-2.5 rounded-xl bg-surface dark:bg-slate-800 shadow-xs font-label-sm text-label-sm flex flex-col items-center gap-1 transition-all active:scale-95 ${
                      isSelected
                        ? 'text-primary dark:text-gradient-end font-bold ring-1 ring-primary/30'
                        : 'text-on-surface dark:text-slate-200 font-semibold hover:text-primary'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        isSelected
                          ? 'text-primary dark:text-gradient-end'
                          : 'text-text-muted dark:text-slate-400'
                      }`}
                    >
                      {city.icon}
                    </span>
                    <span>{city.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
