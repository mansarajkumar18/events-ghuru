import React, { useContext, useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { events } from '../data/eventsData';
import EventCard from '../components/EventCard';
import { User, Ticket, Heart, Bell, Settings, LogOut, CheckCircle, Mail, Phone, Calendar, ArrowRight, Eye } from 'lucide-react';

const Dashboard = () => {
  const { user, logout, wishlist, bookings, notifications, updateProfile, openAuthModal } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  // Selected tab based on URL query or default to 'profile'
  const [activeTab, setActiveTab] = useState('profile');
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');

  // Setting preferences
  const [prefNotification, setPrefNotification] = useState(true);
  const [prefLanguage, setPrefLanguage] = useState('English');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [location.search]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfilePhone(user.phone);
    }
  }, [user]);

  // Redirect to home if not logged in
  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <span className="text-5xl select-none">🔒</span>
        <h2 className="text-xl font-bold">Access Denied</h2>
        <p className="text-slate-400">Please sign in to view your account dashboard.</p>
        <button
          onClick={() => openAuthModal('login')}
          className="px-5 py-2 text-white brand-gradient rounded-xl font-bold"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (profileName.trim()) {
      updateProfile(profileName, profilePhone);
      setProfileSuccess('Profile details saved successfully!');
      setTimeout(() => setProfileSuccess(''), 4000);
    }
  };

  // Find events in wishlist
  const wishlistedEvents = events.filter((e) => wishlist.includes(e.id));

  // Simulated ticket PDF print
  const handlePrintTicket = (bookingCode) => {
    alert(`Downloading Ticket PDF for booking ${bookingCode}...`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none">
      
      {/* Upper Dashboard header banner */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 shadow border border-slate-800">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-20 h-20 rounded-full bg-slate-800 border-2 border-brand-orange ring-4 ring-brand-orange/20"
          />
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-display tracking-tight">{user.name}</h1>
            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1 justify-center sm:justify-start">
              <Mail size={12} className="text-brand-orange shrink-0" /> {user.email}
            </p>
            <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-semibold">Member since {user.joinDate}</p>
          </div>
        </div>

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="flex items-center gap-1.5 px-4 py-2 border border-white/20 hover:border-red-500 hover:text-red-500 text-white text-xs font-bold rounded-xl transition"
        >
          <LogOut size={14} />
          <span>Sign Out</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* LEFT NAV PANEL SIDEBAR */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-4 rounded-2xl shadow-sm h-fit space-y-1">
          <button
            onClick={() => navigate('/dashboard?tab=profile')}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold rounded-xl transition ${
              activeTab === 'profile'
                ? 'bg-brand-orange/10 text-brand-orange'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <User size={16} />
            <span>Profile Details</span>
          </button>

          <button
            onClick={() => navigate('/dashboard?tab=bookings')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl transition ${
              activeTab === 'bookings'
                ? 'bg-brand-orange/10 text-brand-orange'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Ticket size={16} />
              <span>My Bookings</span>
            </span>
            {bookings.length > 0 && (
              <span className="bg-brand-orange/20 text-brand-orange text-[10px] px-2 py-0.5 rounded-full font-bold">
                {bookings.length}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate('/dashboard?tab=wishlist')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl transition ${
              activeTab === 'wishlist'
                ? 'bg-brand-orange/10 text-brand-orange'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Heart size={16} />
              <span>Wishlist</span>
            </span>
            {wishlist.length > 0 && (
              <span className="bg-rose-500/20 text-rose-500 text-[10px] px-2 py-0.5 rounded-full font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate('/dashboard?tab=notifications')}
            className={`w-full flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl transition ${
              activeTab === 'notifications'
                ? 'bg-brand-orange/10 text-brand-orange'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Bell size={16} />
              <span>Notifications</span>
            </span>
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>

          <button
            onClick={() => navigate('/dashboard?tab=settings')}
            className={`w-full flex items-center gap-2.5 px-4 py-3 text-xs font-bold rounded-xl transition ${
              activeTab === 'settings'
                ? 'bg-brand-orange/10 text-brand-orange'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Settings size={16} />
            <span>Preferences</span>
          </button>
        </div>

        {/* RIGHT COLUMN DYNAMIC VIEW */}
        <div className="lg:col-span-3">
          
          {/* TAB 1: EDIT PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">Profile Details</h3>
                <p className="text-xs text-slate-400 mt-1">Manage and edit your account personal information</p>
              </div>

              {profileSuccess && (
                <div className="flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900/50 rounded-xl text-emerald-600 dark:text-emerald-450 text-xs">
                  <CheckCircle size={16} />
                  <span>{profileSuccess}</span>
                </div>
              )}

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-450 uppercase">Full Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-205 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange text-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-450 uppercase">Phone Number</label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-205 dark:border-slate-700 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-450 uppercase">Email Address (Registered)</label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-750 rounded-xl text-xs text-slate-400 cursor-not-allowed"
                  />
                  <p className="text-[9px] text-slate-400 mt-1">Contact customer support to update your registered email address.</p>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 text-white font-extrabold rounded-xl brand-gradient hover:brand-gradient-hover hover:scale-[1.01] active:scale-[0.99] transition shadow-md shadow-brand-orange/15 text-xs"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: MY BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">My Bookings</h3>
                <p className="text-xs text-slate-400 mt-1">Review tickets purchased and download print invoices</p>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl overflow-hidden shadow-sm flex flex-col sm:flex-row items-stretch"
                    >
                      {/* Event thumbnail */}
                      <div className="w-full sm:w-1/4 aspect-[4/3] sm:aspect-square shrink-0 bg-slate-100 dark:bg-slate-800">
                        <img src={booking.eventImage} alt={booking.eventTitle} className="w-full h-full object-cover" />
                      </div>

                      {/* Ticket Details */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4 sm:space-y-0">
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm sm:text-base font-extrabold text-slate-850 dark:text-slate-100">{booking.eventTitle}</h4>
                            <span className="text-[9px] font-extrabold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                              {booking.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Calendar size={12} className="text-brand-orange shrink-0" />
                            <span>{booking.eventDate} | {booking.eventTime}</span>
                          </div>
                          <p className="text-[10px] text-slate-500 truncate max-w-sm">{booking.eventVenue.split(',')[0]}</p>
                        </div>

                        {/* Booking meta info */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs flex-wrap gap-2">
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">Quantity & Tier</span>
                            <p className="font-extrabold text-slate-750 dark:text-slate-350">{booking.ticketsCount} Ticket(s) - {booking.seatTier}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">Total Paid</span>
                            <p className="font-extrabold text-brand-orange">₹{booking.totalPrice.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handlePrintTicket(booking.bookingCode)}
                              className="px-3 py-1.5 border border-slate-205 dark:border-slate-700 hover:border-brand-orange text-slate-600 dark:text-slate-300 hover:text-brand-orange text-[10px] font-bold rounded-lg transition"
                            >
                              Download PDF
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
                  <p className="text-slate-400 text-xs">You haven't booked any event tickets yet.</p>
                  <Link to="/events" className="text-xs text-brand-orange font-bold hover:underline mt-2 inline-block">Book your first event</Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: WISHLIST */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">Wishlist</h3>
                <p className="text-xs text-slate-400 mt-1 font-semibold">Events you have saved for later bookings</p>
              </div>

              {wishlistedEvents.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wishlistedEvents.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl p-6">
                  <p className="text-slate-400 text-xs">Your wishlist is currently empty.</p>
                  <Link to="/events" className="text-xs text-brand-orange font-bold hover:underline mt-2 inline-block">Explore trending events</Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">System Notifications</h3>
                <p className="text-xs text-slate-400 mt-1">Announcements, booking updates, and active alerts</p>
              </div>

              <div className="divide-y divide-slate-105 dark:divide-slate-800 space-y-1">
                {notifications.map((notif) => (
                  <div key={notif.id} className="py-3.5 flex gap-3 items-start first:pt-0">
                    <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-sm ${notif.read ? 'bg-slate-100 text-slate-500' : 'bg-brand-orange/10 text-brand-orange'}`}>
                      {notif.title.includes('Booked') ? '🎟️' : '🔔'}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{notif.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5">{notif.message}</p>
                      <span className="text-[10px] text-slate-400 mt-1.5 block font-mono">{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PREFERENCES / SETTINGS */}
          {activeTab === 'settings' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-6 rounded-2xl shadow-sm space-y-6 animate-fade-in">
              <div>
                <h3 className="text-base font-bold text-slate-850 dark:text-white border-l-3 border-brand-orange pl-3">Preferences Settings</h3>
                <p className="text-xs text-slate-400 mt-1">Configure site alerts, default languages, and preferences</p>
              </div>

              <div className="space-y-6 text-xs text-slate-700 dark:text-slate-300">
                {/* Email alerts */}
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h4 className="font-bold text-slate-850 dark:text-white text-sm">Email Alerts</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Receive booking invoices and event recommendations via email</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefNotification}
                      onChange={(e) => setPrefNotification(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 dark:bg-slate-750 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-slate-650 peer-checked:bg-brand-orange"></div>
                  </label>
                </div>

                {/* Default language */}
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <h4 className="font-bold text-slate-850 dark:text-white text-sm">Site Language</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">Select your default display layout language</p>
                  </div>
                  <select
                    value={prefLanguage}
                    onChange={(e) => setPrefLanguage(e.target.value)}
                    className="px-2 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs"
                  >
                    <option value="English">English</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                  </select>
                </div>

                <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl text-amber-600 dark:text-amber-400 text-xs flex gap-2.5">
                  <span>ℹ️</span>
                  <p className="leading-snug">
                    Preferences are saved automatically in your local browser workspace database.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
