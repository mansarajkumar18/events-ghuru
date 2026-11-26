import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { AuthContext } from '../context/AuthContext';
import { events, offers, organizers, testimonials } from '../data/eventsData';
import EventCard from '../components/EventCard';
import HeroSlider from '../components/HeroSlider';
import { ArrowRight, Star, ShieldCheck, Ticket, Headphones, Compass, Sparkles, Smile, Music, Landmark, BookOpen, Briefcase, Film, Award, Clock } from 'lucide-react';

const Home = () => {
  const { selectedCity } = useContext(LocationContext);
  const { toggleWishlist, wishlist, openAuthModal, user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Filter events based on selected city
  const cityEvents = events.filter(
    (e) => e.city.toLowerCase() === selectedCity.toLowerCase()
  );

  // If city has no events, fallback to all events for display
  const displayEvents = cityEvents.length > 0 ? cityEvents : events;

  // Trending Events (promoted or top rated)
  const trendingEvents = displayEvents.filter(e => e.promoted || parseFloat(e.rating) >= 4.7).slice(0, 4);

  // Upcoming Events (all events in city)
  const upcomingEvents = displayEvents.slice(0, 8);

  // Weekend Events (isWeekend: true)
  const weekendEvents = displayEvents.filter(e => e.isWeekend).slice(0, 4);

  // Popular Categories list with icons and counts
  const categoriesList = [
    { name: 'Comedy Shows', icon: <Smile size={24} className="text-amber-500" /> },
    { name: 'Music Shows', icon: <Music size={24} className="text-rose-500" /> },
    { name: 'Live Concerts', icon: <Compass size={24} className="text-blue-500" /> },
    { name: 'Spiritual Events', icon: <Landmark size={24} className="text-purple-500" /> },
    { name: 'Theatre', icon: <Film size={24} className="text-emerald-500" /> },
    { name: 'Workshops', icon: <BookOpen size={24} className="text-teal-500" /> },
    { name: 'Conferences', icon: <Briefcase size={24} className="text-indigo-500" /> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
      
      {/* HERO SECTION (Banner on left, Offers/Organizers on right matching image 1) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Side: Hero Banner Slider */}
        <div className="lg:col-span-2">
          <HeroSlider />
        </div>

        {/* Right Side: Side widgets matching Image 1 layout */}
        <div className="space-y-4">
          {/* Offer Card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-850 p-5 rounded-2xl border border-amber-100 dark:border-slate-700 shadow-sm relative overflow-hidden flex flex-col justify-between h-[160px]">
            <div className="absolute right-4 top-4 w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center text-orange-600 text-2xl font-bold">
              🎁
            </div>
            <div>
              <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest">Exciting Offers for You!</span>
              <h3 className="text-base font-extrabold text-slate-850 dark:text-slate-100 mt-1">Get flat 20% OFF</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">on your first booking</p>
              <div className="inline-block mt-2 px-2.5 py-1 text-[10px] font-bold font-mono text-orange-600 dark:text-orange-400 bg-orange-100/50 dark:bg-slate-700 rounded border border-orange-200/50 dark:border-slate-650">
                USE CODE: EVENTS20
              </div>
            </div>
            <button 
              onClick={() => navigate('/events')}
              className="w-full mt-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg transition"
            >
              Book Now
            </button>
          </div>

          {/* Become Organizer Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-5 rounded-2xl text-white shadow-sm flex items-center justify-between gap-4 h-[120px] relative overflow-hidden group">
            {/* background gradient bubble */}
            <div className="absolute -right-10 -top-10 w-24 h-24 bg-brand-orange/20 rounded-full blur-xl group-hover:scale-125 transition duration-500"></div>
            
            <div className="space-y-1 relative z-10">
              <h3 className="text-sm font-extrabold font-display uppercase tracking-wider text-brand-orange-light">Become an Organizer</h3>
              <p className="text-[11px] text-slate-300 leading-tight">Host events, reach millions & grow your brand with us.</p>
              <button 
                onClick={() => openAuthModal('register')}
                className="mt-2.5 px-3 py-1.5 bg-white text-slate-900 hover:bg-brand-orange hover:text-white text-[11px] font-bold rounded-lg transition"
              >
                Get Started
              </button>
            </div>
            <span className="text-4xl shrink-0 select-none animate-pulse-slow">🎙️</span>
          </div>

          {/* Why Choose Us Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Why Choose EventsGhuru?</h3>
            <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-600 dark:text-slate-400">
              <div className="flex gap-2">
                <Compass size={14} className="text-orange-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Wide Range</h4>
                  <p className="text-[9px] leading-tight text-slate-500">Comedy, music, plays</p>
                </div>
              </div>
              <div className="flex gap-2">
                <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">100% Secure</h4>
                  <p className="text-[9px] leading-tight text-slate-500">Safe online payments</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Ticket size={14} className="text-blue-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Instant Tix</h4>
                  <p className="text-[9px] leading-tight text-slate-500">Immediate PDF QR codes</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Headphones size={14} className="text-purple-500 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">24/7 Care</h4>
                  <p className="text-[9px] leading-tight text-slate-500">Dedicated support team</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TRENDING EVENTS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">
              Trending Events in <span className="text-brand-orange">{selectedCity}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">Highly recommended premium experiences</p>
          </div>
          <Link
            to="/events"
            className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-brand-red transition group"
          >
            <span>View All</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition duration-200" />
          </Link>
        </div>
        
        {trendingEvents.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trendingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-500">No trending events in {selectedCity} right now.</p>
            <Link to="/events" className="text-xs text-brand-orange font-bold hover:underline mt-2 inline-block">Explore other categories</Link>
          </div>
        )}
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">Popular Categories</h2>
            <p className="text-xs sm:text-sm text-slate-400">Explore events by your preferred interests</p>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar py-2">
          {categoriesList.map((cat) => (
            <button
              key={cat.name}
              onClick={() => navigate(`/events?category=${encodeURIComponent(cat.name)}`)}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 hover:border-brand-orange/50 dark:hover:border-brand-orange/30 hover:shadow-md hover:scale-[1.03] rounded-2xl min-w-[120px] transition duration-300 group shrink-0"
            >
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-2.5 group-hover:scale-110 transition duration-300">
                {cat.icon}
              </div>
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-brand-orange transition text-center whitespace-nowrap">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">Upcoming Events</h2>
            <p className="text-xs sm:text-sm text-slate-400">Plan ahead for the next big event</p>
          </div>
          <Link
            to="/events"
            className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-brand-red transition group"
          >
            <span>View All</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition duration-200" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {upcomingEvents.slice(0, 4).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* WEEKEND EVENTS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Clock className="text-brand-orange shrink-0 animate-pulse" size={22} />
              Weekend Special Events
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">Handpicked events for this Saturday and Sunday</p>
          </div>
          <Link
            to="/events?date=Weekend"
            className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:text-brand-red transition group"
          >
            <span>Explore Weekend</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition duration-200" />
          </Link>
        </div>
        {weekendEvents.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {weekendEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-xs">No specific weekend events in {selectedCity} right now.</p>
            <button 
              onClick={() => navigate('/events')} 
              className="text-xs font-bold text-brand-orange mt-2 hover:underline"
            >
              Explore General Events
            </button>
          </div>
        )}
      </section>

      {/* TOP ORGANIZERS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">Featured Organizers</h2>
            <p className="text-xs sm:text-sm text-slate-400">Discover premium shows by verified event managers</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {organizers.map((org) => (
            <div
              key={org.name}
              className="flex items-center gap-3.5 p-4 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl shadow-sm hover:border-brand-orange/40 hover:scale-[1.01] transition"
            >
              <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-100 dark:border-slate-700">
                <img src={org.logo} className="w-8 h-8 object-contain" alt={org.name} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">{org.name}</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star size={10} className="fill-amber-500 text-amber-500 shrink-0" />
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{org.rating} Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFERS PANEL */}
      <section className="bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-6 sm:p-10 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 select-none">
        <div className="absolute left-10 -bottom-16 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
        <div className="absolute right-1/4 -top-16 w-44 h-44 bg-white/5 rounded-full blur-2xl"></div>
        
        <div className="space-y-2 text-center md:text-left relative z-10 max-w-lg">
          <span className="inline-block bg-yellow-400 text-slate-900 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow">
            Special Promo
          </span>
          <h2 className="text-xl sm:text-3xl font-black font-display tracking-tight leading-tight">
            Register as a Brand Organizer & Sell Tickets Instantly!
          </h2>
          <p className="text-xs sm:text-sm text-slate-100">
            Enjoy 0% platform charges for your first 3 listed events. List music shows, startup meetups, or local stand-up sessions and start collecting bookings inside minutes.
          </p>
        </div>

        <div className="shrink-0 relative z-10">
          <button
            onClick={() => openAuthModal('register')}
            className="px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 text-sm font-extrabold rounded-xl transition shadow-md hover:scale-[1.02] active:scale-[0.98]"
          >
            Become an Organizer
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="space-y-4">
        <div className="text-center max-w-md mx-auto">
          <h2 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">User Reviews</h2>
          <p className="text-xs text-slate-400">What active event goers are saying about us</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl shadow-sm space-y-3 relative"
            >
              <div className="text-4xl text-brand-orange/10 absolute right-4 top-2 font-serif font-black select-none">“</div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={`fill-amber-500 ${
                      i < Math.floor(t.rating) ? 'text-amber-500' : 'text-slate-350'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic relative z-10">
                "{t.feedback}"
              </p>
              <div className="flex items-center gap-2 pt-1 border-t border-slate-50 dark:border-slate-800">
                <div className="w-8 h-8 rounded-full bg-brand-orange/5 text-brand-orange font-bold text-xs flex items-center justify-center">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{t.name}</h4>
                  <span className="text-[10px] text-slate-400 font-semibold">{t.city} User</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
