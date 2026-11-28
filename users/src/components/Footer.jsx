import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Footer = () => {
  const { theme, toggleTheme } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <footer className="bg-surface-container-low/80 dark:bg-slate-900/90 text-on-surface-variant dark:text-slate-300 pt-10 pb-8 border-t border-border-subtle dark:border-slate-800 select-none transition-colors">
      <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gradient-start via-gradient-mid to-gradient-end flex items-center justify-center shadow-md shadow-gradient-mid/20">
                <span className="material-symbols-outlined text-white text-[20px]">
                  confirmation_number
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-md text-headline-md leading-none text-on-surface dark:text-white font-extrabold">
                  Events<span className="text-primary-container">Ghuru</span>
                </span>
                <span className="font-label-badge text-label-badge text-text-muted tracking-widest uppercase">
                  Live Experiences
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 leading-relaxed">
              EventsGhuru is India&apos;s destination for live event discovery and instant booking — concerts, stand-up comedy, theatre, workshops, and sports.
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-slate-800 text-on-surface dark:text-slate-200 font-label-sm text-label-sm shadow-xs transition active:scale-95"
            >
              <span className="material-symbols-outlined text-[16px] text-rating-gold">
                {theme === 'light' ? 'dark_mode' : 'light_mode'}
              </span>
              <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-label-md text-label-md text-on-surface dark:text-white uppercase tracking-wider mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 font-body-sm text-body-sm text-text-muted dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-primary-container transition">
                  Explore Events
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-primary-container transition">
                  Discover All
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=bookings" className="hover:text-primary-container transition">
                  My Bookings
                </Link>
              </li>
              <li>
                <Link to="/dashboard?tab=wishlist" className="hover:text-primary-container transition">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/organizer" className="hover:text-primary-container transition font-semibold text-primary dark:text-gradient-end">
                  Organizer Portal
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-primary-container transition font-semibold">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-label-md text-label-md text-on-surface dark:text-white uppercase tracking-wider mb-3">
              Support &amp; Contact
            </h3>
            <ul className="space-y-2.5 font-body-sm text-body-sm text-text-muted dark:text-slate-400">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end">
                  mail
                </span>
                <span>support@eventsghuru.com</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end">
                  call
                </span>
                <span>+91 44 2836 7849 (10 AM - 7 PM)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end shrink-0">
                  location_on
                </span>
                <span>Anna Salai, Teynampet, Chennai - 600018</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-label-md text-label-md text-on-surface dark:text-white uppercase tracking-wider mb-3">
              Newsletter
            </h3>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 mb-3 leading-relaxed">
              Get updates about trending concerts, comedy tickets, and offers in your city.
            </p>
            {submitted ? (
              <div className="flex items-center gap-2 p-3 bg-emerald-500/15 rounded-xl text-emerald-600 dark:text-emerald-400 font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[18px]">
                  check_circle
                </span>
                <span>Subscribed! Check your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-3.5 py-2 bg-surface-container-lowest dark:bg-slate-800 rounded-full font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary flex items-center justify-center shrink-0 active:scale-95 transition"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 border-t border-surface-container-high dark:border-slate-800 text-center font-label-badge text-label-badge text-text-muted flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} EventsGhuru. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-primary-container transition">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-primary-container transition">
              Terms of Service
            </a>
            <a href="#sitemap" className="hover:text-primary-container transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
