import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
  const { selectedCity, setIsLocationModalOpen } = useContext(LocationContext);
  const {
    user,
    logout,
    openAuthModal,
    notifications,
    markAllNotificationsRead,
    theme,
    toggleTheme,
  } = useContext(AuthContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navigate = useNavigate();
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/events?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    } else {
      navigate('/events');
      setIsSearchOpen(false);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="fixed top-0 w-full z-50 pt-safe bg-surface/85 dark:bg-surface-dark/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,23,42,0.04)] dark:shadow-[0_1px_8px_rgba(0,0,0,0.3)] transition-colors">
      <div className="max-w-7xl mx-auto h-16 px-margin lg:px-margin-desktop flex items-center justify-between gap-space-sm">
        {/* Left: Logo + City Pill */}
        <div className="flex items-center gap-space-sm min-w-0">
          <Link to="/" className="flex items-center gap-space-xs shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gradient-start via-gradient-mid to-gradient-end flex items-center justify-center shadow-md shadow-gradient-mid/20">
              <span className="material-symbols-outlined text-white text-[20px]">
                confirmation_number
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-md text-headline-md leading-none text-on-surface dark:text-white tracking-tight font-extrabold">
                Events<span className="text-primary-container">Ghuru</span>
              </span>
              <span className="font-label-badge text-label-badge text-text-muted dark:text-slate-400 tracking-widest uppercase">
                Live Experiences
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-0.5 px-space-sm py-1 bg-surface-container-high/60 dark:bg-slate-800 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 transition-colors ml-1 min-h-[32px] max-w-[125px] sm:max-w-none"
          >
            <span className="material-symbols-outlined text-[14px] text-primary dark:text-gradient-end shrink-0">
              location_on
            </span>
            <span className="font-label-sm text-label-sm text-on-surface dark:text-slate-100 font-semibold truncate">
              {selectedCity}
            </span>
            <span className="material-symbols-outlined text-[14px] text-on-surface-variant dark:text-slate-400 shrink-0">
              arrow_drop_down
            </span>
          </button>
        </div>

        {/* Right: Search, Notifications, Profile */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            aria-label="Search"
            onClick={() => {
              setIsSearchOpen((prev) => !prev);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            className={`w-11 h-11 flex items-center justify-center rounded-full transition-colors ${
              isSearchOpen
                ? 'bg-primary-fixed/70 text-primary dark:bg-slate-800 dark:text-gradient-end'
                : 'hover:bg-surface-container-high/70 dark:hover:bg-slate-800 text-on-surface dark:text-slate-100'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">
              {isSearchOpen ? 'close' : 'search'}
            </span>
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => {
                const next = !showNotifications;
                setShowNotifications(next);
                setShowProfileMenu(false);
                if (next) markAllNotificationsRead();
              }}
              className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-container-high/70 dark:hover:bg-slate-800 transition-colors text-on-surface dark:text-slate-100"
            >
              <span className="material-symbols-outlined text-[22px]">notifications</span>
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-badge-promoted ring-2 ring-surface dark:ring-surface-dark" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest dark:bg-slate-900 rounded-2xl shadow-xl border border-border-subtle dark:border-slate-800 z-50 overflow-hidden animate-fade-in">
                <div className="px-4 py-3 bg-surface-container-low dark:bg-slate-800 flex items-center justify-between">
                  <h3 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                    Notifications
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="font-label-sm text-label-sm text-primary-container hover:underline"
                  >
                    Close
                  </button>
                </div>
                <div className="divide-y divide-border-subtle dark:divide-slate-800 max-h-64 overflow-y-auto no-scrollbar">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3.5 text-body-sm transition ${
                        notif.read ? 'opacity-75' : 'bg-primary-fixed/20 dark:bg-slate-800/60'
                      }`}
                    >
                      <h4 className="font-label-md text-label-md text-on-surface dark:text-white mb-0.5">
                        {notif.title}
                      </h4>
                      <p className="text-text-muted dark:text-slate-400 leading-snug">
                        {notif.message}
                      </p>
                      <span className="font-label-badge text-label-badge text-text-muted mt-1.5 block">
                        {notif.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile / Login Button */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              aria-label={user ? 'Account menu' : 'Sign in'}
              onClick={() => {
                if (!user) {
                  openAuthModal('login');
                } else {
                  setShowProfileMenu((prev) => !prev);
                  setShowNotifications(false);
                }
              }}
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-0.5 shadow-sm overflow-hidden ring-2 ring-transparent hover:ring-primary-fixed-dim transition-all active:scale-95"
              title={user ? user.name : 'Sign In'}
            >
              {user ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="material-symbols-outlined text-on-primary text-[18px]">
                  person
                </span>
              )}
            </button>

            {user && showProfileMenu && (
              <div className="absolute right-0 mt-2 w-60 bg-surface-container-lowest dark:bg-slate-900 rounded-2xl shadow-xl border border-border-subtle dark:border-slate-800 z-50 overflow-hidden animate-fade-in">
                <div className="px-4 py-3 bg-surface-container-low dark:bg-slate-800">
                  <p className="font-label-lg text-label-lg text-on-surface dark:text-white truncate">
                    {user.name}
                  </p>
                  <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 truncate">
                    {user.email}
                  </p>
                </div>
                <div className="p-1.5 flex flex-col gap-0.5">
                  <Link
                    to="/dashboard"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-md text-label-md text-on-surface dark:text-slate-200 hover:bg-surface-container-low dark:hover:bg-slate-800 transition"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      account_circle
                    </span>
                    <span>Profile &amp; Dashboard</span>
                  </Link>
                  <Link
                    to="/dashboard?tab=bookings"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-md text-label-md text-on-surface dark:text-slate-200 hover:bg-surface-container-low dark:hover:bg-slate-800 transition"
                  >
                    <span className="material-symbols-outlined text-[18px] text-gradient-mid">
                      confirmation_number
                    </span>
                    <span>My Tickets</span>
                  </Link>
                  <Link
                    to="/organizer"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-md text-label-md text-on-surface dark:text-slate-200 hover:bg-surface-container-low dark:hover:bg-slate-800 transition"
                  >
                    <span className="material-symbols-outlined text-[18px] text-primary">
                      campaign
                    </span>
                    <span>Organizer Portal</span>
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-md text-label-md text-on-surface dark:text-slate-200 hover:bg-surface-container-low dark:hover:bg-slate-800 transition"
                  >
                    <span className="material-symbols-outlined text-[18px] text-secondary">
                      admin_panel_settings
                    </span>
                    <span>Admin Console</span>
                  </Link>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex items-center justify-between px-3 py-2 rounded-xl font-label-md text-label-md text-on-surface dark:text-slate-200 hover:bg-surface-container-low dark:hover:bg-slate-800 transition w-full text-left"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-rating-gold">
                        {theme === 'light' ? 'dark_mode' : 'light_mode'}
                      </span>
                      <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                      navigate('/');
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl font-label-md text-label-md text-error hover:bg-error-container/40 dark:hover:bg-red-950/40 transition w-full text-left"
                  >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-border-subtle dark:border-slate-800 bg-surface-container-lowest dark:bg-slate-900 px-margin lg:px-margin-desktop py-3 animate-slide-up">
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto relative flex items-center">
            <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5">
              search
            </span>
            <input
              type="text"
              placeholder={`Search concerts, comedy, workshops in ${selectedCity}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full pl-10 pr-24 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-full font-body-md text-body-md text-on-surface dark:text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gradient-mid/40 transition"
            />
            <button
              type="submit"
              className="absolute right-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary font-label-sm text-label-sm shadow-sm active:scale-95 transition"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </header>
  );
};

export default Header;
