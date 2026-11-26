import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { AuthContext } from '../context/AuthContext';
import { Search, MapPin, Bell, Sun, Moon, LogOut, User, Gift, Percent, Calendar, Briefcase, ChevronDown } from 'lucide-react';
import { events } from '../data/eventsData';

const Header = () => {
  const { selectedCity, setIsLocationModalOpen } = useContext(LocationContext);
  const { user, logout, openAuthModal, notifications, markAllNotificationsRead } = useContext(AuthContext);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [dateTimeStr, setDateTimeStr] = useState('');
  
  const navigate = useNavigate();

  // Clock in subheader (matching image 2 & 4 style)
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      const dayStr = now.toLocaleDateString('en-US', { weekday: 'short' });
      setDateTimeStr(`${timeStr} | ${dateStr}, ${dayStr}`);
    };
    
    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Theme synchronization
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/events?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition duration-300 w-full z-40 relative">
      {/* Top Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-white font-bold text-2xl shadow-md shadow-brand-orange/20 select-none">
            e
          </div>
          <div className="flex flex-col">
            <span className="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-800 dark:text-slate-100">
              Events<span className="text-brand-orange">Ghuru</span>
            </span>
            <span className="text-[9px] text-slate-400 font-semibold tracking-wider uppercase select-none leading-none -mt-1">
              Experience events like never before
            </span>
          </div>
        </Link>

        {/* Center Search Box (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-[600px] mx-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full flex items-center">
            <Search size={18} className="absolute left-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search for Movies, Events, Plays, Sports and Activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange/50 transition shadow-sm"
            />
          </form>
        </div>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search Toggle Icon (Mobile Only) */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`md:hidden p-2 border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40 rounded-lg text-slate-500 dark:text-slate-400 transition ${
              isSearchOpen ? 'bg-brand-orange/10 text-brand-orange border-brand-orange/40' : ''
            }`}
            title="Search Events"
          >
            <Search size={18} />
          </button>

          {/* City Selector */}
          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40 text-slate-700 dark:text-slate-350 text-sm font-semibold transition"
          >
            <MapPin size={16} className="text-brand-orange shrink-0 animate-bounce-slow" />
            <span className="max-w-[80px] sm:max-w-none truncate">{selectedCity}</span>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40 rounded-lg text-slate-500 dark:text-slate-400 transition"
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                if (!showNotifications) markAllNotificationsRead();
              }}
              className="p-2 border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40 rounded-lg text-slate-500 dark:text-slate-400 transition relative"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-red text-[9px] font-bold text-white rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden animate-fade-in">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-750 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Notifications</h3>
                  <button onClick={() => setShowNotifications(false)} className="text-[10px] font-semibold text-brand-orange">Close</button>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-60 overflow-y-auto premium-scrollbar">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`p-3 text-xs transition ${notif.read ? 'opacity-70' : 'bg-brand-orange/5'}`}>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-0.5">{notif.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400 leading-snug">{notif.message}</p>
                      <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Login */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/dashboard"
                className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40 p-1 pr-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full bg-slate-100 ring-2 ring-brand-orange/30"
                />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 hidden sm:inline max-w-[80px] truncate">
                  {user.name}
                </span>
              </Link>
              <button
                onClick={logout}
                className="p-2 border border-slate-200 dark:border-slate-700 hover:border-red-500/50 text-slate-400 hover:text-red-500 rounded-lg transition"
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => openAuthModal('login')}
                className="px-4 py-2 border border-brand-orange text-brand-orange hover:bg-brand-orange/5 text-xs font-bold rounded-lg transition shrink-0"
              >
                Login
              </button>
              <button
                onClick={() => openAuthModal('register')}
                className="px-4 py-2 brand-gradient hover:brand-gradient-hover text-white text-xs font-bold rounded-lg transition shadow-sm hidden sm:inline shrink-0"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Slide-down Search Box (Mobile) */}
      {isSearchOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-inner animate-slide-up relative z-50">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex">
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/30 focus:border-brand-orange transition"
                autoFocus
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 brand-gradient text-white rounded-r-lg hover:brand-gradient-hover transition">
                <Search size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Secondary Sub-Header Navigation (Megaphone, Corporate, Offers, Clock) */}
      <div className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between flex-wrap gap-2 text-xs font-semibold text-slate-650 dark:text-slate-400">
          {/* Clock / Calendar on the left */}
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 select-none pr-4 md:border-r md:border-slate-200 md:dark:border-slate-800">
            <Calendar size={14} className="text-brand-orange shrink-0 animate-pulse" />
            <span className="font-mono tracking-tight text-slate-700 dark:text-slate-300">{dateTimeStr}</span>
          </div>

          {/* Navigation links on the right */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/events" className="flex items-center gap-1.5 hover:text-brand-orange transition">
              <Calendar size={14} className="text-brand-orange shrink-0" />
              <span>Host Event</span>
            </Link>
            <Link to="/events" className="flex items-center gap-1.5 hover:text-brand-orange transition">
              <Briefcase size={14} className="text-indigo-500 shrink-0" />
              <span>Corporate</span>
            </Link>
            <Link to="/events" className="flex items-center gap-1.5 hover:text-brand-orange transition">
              <Percent size={14} className="text-emerald-500 shrink-0" />
              <span>Offers</span>
            </Link>
            <Link to="/events" className="flex items-center gap-1.5 hover:text-brand-orange transition">
              <Gift size={14} className="text-pink-500 shrink-0" />
              <span>Rewards</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
