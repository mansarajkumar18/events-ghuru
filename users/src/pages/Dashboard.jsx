import React, { useContext, useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlatformContext } from '../context/PlatformContext';
import EventCard from '../components/EventCard';
import TicketPassModal from '../components/TicketPassModal';

const Dashboard = () => {
  const {
    user,
    logout,
    wishlist,
    bookings,
    notifications,
    updateProfile,
    openAuthModal,
    theme,
    toggleTheme,
  } = useContext(AuthContext);

  const {
    eventsList,
    organizersList,
    followedOrganizers,
    toggleFollowOrganizer,
    requestBookingRefund,
    supportTickets,
    createSupportTicket,
  } = useContext(PlatformContext);

  const location = useLocation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [bookingFilter, setBookingFilter] = useState('All'); // 'All' | 'Confirmed' | 'Refunded'
  const [selectedPassBooking, setSelectedPassBooking] = useState(null);

  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileSuccess, setProfileSuccess] = useState('');

  const [prefNotification, setPrefNotification] = useState(true);
  const [prefLanguage, setPrefLanguage] = useState('English');

  const [supportSubject, setSupportSubject] = useState('');
  const [supportCategory, setSupportCategory] = useState('Ticketing');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get('tab');
    setActiveTab(tabParam || 'profile');
  }, [location.search]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfilePhone(user.phone);
    }
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-margin py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-[32px]">lock</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg text-on-surface dark:text-white">
          Sign in to EventsGhuru
        </h2>
        <p className="font-body-md text-body-md text-text-muted max-w-sm mx-auto">
          Please sign in to access your profile, QR e-tickets, saved events, and preferences.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => openAuthModal('login')}
            className="px-6 py-3 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-95 transition min-h-[44px]"
          >
            Sign In Now
          </button>
          <Link
            to="/organizer"
            className="px-6 py-3 rounded-full bg-surface-container-lowest dark:bg-slate-900 text-on-surface dark:text-white font-label-lg text-label-lg shadow-sm"
          >
            Open Organizer Portal
          </Link>
        </div>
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

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportSubject.trim()) return;
    createSupportTicket({ subject: supportSubject.trim(), category: supportCategory });
    setSupportSubject('');
  };

  const wishlistedEvents = eventsList.filter((e) => wishlist.includes(e.id));
  const followedOrgDetails = organizersList.filter((o) =>
    followedOrganizers.includes(o.id)
  );
  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredBookings = bookings.filter((b) => {
    if (bookingFilter === 'All') return true;
    return b.status === bookingFilter;
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'person' },
    {
      id: 'bookings',
      label: 'My Tickets',
      icon: 'confirmation_number',
      badge: bookings.length > 0 ? bookings.length : null,
      badgeClass: 'bg-primary-fixed text-primary',
    },
    {
      id: 'wishlist',
      label: 'Saved',
      icon: 'favorite',
      badge: wishlist.length > 0 ? wishlist.length : null,
      badgeClass: 'bg-secondary-fixed text-secondary',
    },
    {
      id: 'notifications',
      label: 'Alerts',
      icon: 'notifications',
      badge: unreadCount > 0 ? unreadCount : null,
      badgeClass: 'bg-badge-promoted text-white',
    },
    { id: 'settings', label: 'Preferences & Help', icon: 'tune' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg select-none">
      {/* Upper Dashboard Banner */}
      <div className="bg-surface-dark text-white rounded-3xl p-5 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 mb-6 shadow-lg">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-slate-800 ring-4 ring-gradient-mid/30 object-cover"
          />
          <div>
            <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-white font-extrabold tracking-tight">
              {user.name}
            </h1>
            <p className="font-body-sm text-body-sm text-white/75 mt-1 flex items-center gap-1 justify-center sm:justify-start">
              <span className="material-symbols-outlined text-[14px] text-gradient-end">
                mail
              </span>
              <span>{user.email}</span>
            </p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-white/10 font-label-badge text-label-badge uppercase tracking-widest text-gradient-end">
              Member since {user.joinDate}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            to="/organizer"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-sm text-label-sm shadow-sm min-h-[40px]"
          >
            <span className="material-symbols-outlined text-[16px]">campaign</span>
            <span>Organizer Hub</span>
          </Link>
          <Link
            to="/admin"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-label-sm text-label-sm min-h-[40px]"
          >
            <span className="material-symbols-outlined text-[16px]">admin_panel_settings</span>
            <span>Admin Console</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-badge-promoted text-white font-label-sm text-label-sm transition min-h-[40px]"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="lg:col-span-1">
          <div className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar pb-1 lg:bg-surface-container-lowest lg:dark:bg-slate-900 lg:p-3 lg:rounded-2xl lg:shadow-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    navigate(
                      tab.id === 'profile'
                        ? '/dashboard'
                        : `/dashboard?tab=${tab.id}`
                    )
                  }
                  className={`flex items-center justify-between gap-2 px-4 py-2.5 lg:py-3 rounded-full lg:rounded-xl font-label-md text-label-md shrink-0 transition ${
                    isActive
                      ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest dark:bg-slate-900 lg:bg-transparent text-on-surface dark:text-slate-300 hover:bg-surface-container-low dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={`material-symbols-outlined text-[18px] ${
                        isActive ? 'font-variation-fill' : ''
                      }`}
                    >
                      {tab.icon}
                    </span>
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </span>
                  {tab.badge !== undefined && tab.badge !== null && (
                    <span
                      className={`px-2 py-0.5 rounded-full font-label-badge text-label-badge ${
                        isActive ? 'bg-white/25 text-white' : tab.badgeClass
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Tab View */}
        <div className="lg:col-span-3">
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-5 animate-fade-in">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                  <span>Profile Details</span>
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                  Manage and edit your account personal information
                </p>
              </div>

              {profileSuccess && (
                <div className="flex items-center gap-2 p-3 bg-emerald-500/10 rounded-xl text-emerald-600 dark:text-emerald-400 font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    check_circle
                  </span>
                  <span>{profileSuccess}</span>
                </div>
              )}

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-badge text-label-badge text-text-muted uppercase">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl font-body-sm text-body-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Email Address (Registered)
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-3.5 py-2.5 bg-surface-container-high/50 dark:bg-slate-800/50 rounded-xl font-body-sm text-body-sm text-text-muted cursor-not-allowed"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full text-on-primary font-label-lg text-label-lg bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-95 transition min-h-[44px]"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>
          )}

          {/* TAB 2: MY TICKETS / BOOKINGS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                    <span>My Tickets &amp; Bookings</span>
                  </h3>
                  <p className="font-body-sm text-body-sm text-text-muted mt-1">
                    View QR passes, download PDFs, or request refunds
                  </p>
                </div>

                <div className="flex gap-1.5 bg-surface-container-lowest dark:bg-slate-900 p-1 rounded-full shadow-xs">
                  {['All', 'Confirmed', 'Refunded'].map((statusOpt) => (
                    <button
                      key={statusOpt}
                      type="button"
                      onClick={() => setBookingFilter(statusOpt)}
                      className={`px-3 py-1 rounded-full font-label-sm text-label-sm transition ${
                        bookingFilter === statusOpt
                          ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white'
                          : 'text-text-muted'
                      }`}
                    >
                      {statusOpt}
                    </button>
                  ))}
                </div>
              </div>

              {filteredBookings.length > 0 ? (
                <div className="space-y-3">
                  {filteredBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="bg-surface-container-lowest dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm flex flex-col sm:flex-row items-stretch"
                    >
                      <div className="w-full sm:w-44 h-36 sm:h-auto shrink-0 bg-surface-dark">
                        <img
                          src={booking.eventImage}
                          alt={booking.eventTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                              {booking.eventTitle}
                            </h4>
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-label-badge text-label-badge uppercase shrink-0 ${
                                booking.status === 'Refunded'
                                  ? 'bg-error-container text-on-error-container'
                                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              }`}
                            >
                              {booking.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-text-muted">
                            <span className="material-symbols-outlined text-[15px] text-primary dark:text-gradient-end">
                              calendar_month
                            </span>
                            <span>
                              {booking.eventDate} • {booking.eventTime}
                            </span>
                          </div>
                          <p className="font-body-sm text-body-sm text-text-muted truncate">
                            {booking.eventVenue.split(',')[0]} • Code: {booking.bookingCode}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-border-subtle dark:border-slate-800 flex justify-between items-center flex-wrap gap-3">
                          <div>
                            <span className="font-label-badge text-label-badge text-text-muted uppercase block">
                              Quantity &amp; Tier
                            </span>
                            <p className="font-label-md text-label-md text-on-surface dark:text-white font-bold">
                              {booking.ticketsCount} Ticket(s) • {booking.seatTier}
                              {booking.seatIds?.length > 0
                                ? ` (${booking.seatIds.join(', ')})`
                                : ''}
                            </p>
                          </div>
                          <div>
                            <span className="font-label-badge text-label-badge text-text-muted uppercase block">
                              Total Paid
                            </span>
                            <p className="font-label-lg text-label-lg text-primary-container font-extrabold">
                              ₹{booking.totalPrice.toLocaleString('en-IN')}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedPassBooking(booking)}
                              className="px-4 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary font-label-sm text-label-sm shadow-xs flex items-center gap-1 min-h-[38px]"
                            >
                              <span className="material-symbols-outlined text-[15px]">
                                qr_code_2
                              </span>
                              <span>View QR Pass</span>
                            </button>
                            {booking.status !== 'Refunded' && (
                              <button
                                type="button"
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Cancel booking ${booking.bookingCode} and request full refund?`
                                    )
                                  ) {
                                    requestBookingRefund(booking.id);
                                  }
                                }}
                                className="px-3.5 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 hover:bg-error-container text-error font-label-sm text-label-sm transition min-h-[38px]"
                              >
                                Refund
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-surface-container-lowest dark:bg-slate-900 rounded-2xl p-6 shadow-sm space-y-3">
                  <span className="material-symbols-outlined text-[40px] text-text-muted">
                    confirmation_number
                  </span>
                  <p className="font-body-md text-body-md text-text-muted">
                    No bookings found under {bookingFilter}.
                  </p>
                  <Link
                    to="/events"
                    className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary font-label-sm text-label-sm"
                  >
                    Explore Events
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SAVED & FOLLOWED ORGANIZERS */}
          {activeTab === 'wishlist' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                  <span>Saved Events</span>
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                  Events you have bookmarked for later
                </p>
              </div>

              {wishlistedEvents.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm sm:gap-4">
                  {wishlistedEvents.map((event) => (
                    <EventCard key={event.id} event={event} variant="compact" />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-surface-container-lowest dark:bg-slate-900 rounded-2xl p-6 shadow-sm space-y-3">
                  <span className="material-symbols-outlined text-[36px] text-text-muted">
                    favorite_border
                  </span>
                  <p className="font-body-md text-body-md text-text-muted">
                    Your saved wishlist is currently empty.
                  </p>
                  <Link
                    to="/events"
                    className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary font-label-sm text-label-sm"
                  >
                    Explore trending events
                  </Link>
                </div>
              )}

              {/* Followed Organizers */}
              <div className="space-y-3 pt-2">
                <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                  Followed Organizers ({followedOrgDetails.length})
                </h3>
                {followedOrgDetails.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {followedOrgDetails.map((org) => (
                      <div
                        key={org.id}
                        className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gradient-start to-gradient-end text-white font-bold flex items-center justify-center">
                            {org.initials}
                          </div>
                          <div>
                            <p className="font-label-lg text-label-lg text-on-surface dark:text-white">
                              {org.name}
                            </p>
                            <p className="font-body-sm text-body-sm text-text-muted">
                              ★ {org.rating} • {org.city}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFollowOrganizer(org.id, org.name)}
                          className="px-3 py-1.5 rounded-full bg-surface-container-low dark:bg-slate-800 text-text-muted font-label-sm text-label-sm"
                        >
                          Unfollow
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body-sm text-body-sm text-text-muted">
                    Follow organizers on any event page to get notified of new shows.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4 animate-fade-in">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                  <span>System Notifications</span>
                </h3>
                <p className="font-body-sm text-body-sm text-text-muted mt-1">
                  Announcements, booking updates, and active alerts
                </p>
              </div>

              <div className="divide-y divide-border-subtle dark:divide-slate-800">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="py-3.5 flex gap-3 items-start first:pt-0 last:pb-0"
                  >
                    <div
                      className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center ${
                        notif.read
                          ? 'bg-surface-container-low dark:bg-slate-800 text-text-muted'
                          : 'bg-primary-fixed text-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {notif.title.includes('Booked')
                          ? 'confirmation_number'
                          : 'notifications'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-label-md text-label-md text-on-surface dark:text-white font-bold">
                        {notif.title}
                      </h4>
                      <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                        {notif.message}
                      </p>
                      <span className="font-label-badge text-label-badge text-text-muted mt-1 block">
                        {notif.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PREFERENCES & HELP */}
          {activeTab === 'settings' && (
            <div className="space-y-5 animate-fade-in">
              <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                    <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                    <span>Preferences Settings</span>
                  </h3>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-border-subtle dark:border-slate-800">
                  <div>
                    <h4 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                      Dark Appearance
                    </h4>
                    <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                      Switch between light surface and dark slate theme
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-white font-label-sm text-label-sm"
                  >
                    <span className="material-symbols-outlined text-[18px] text-rating-gold">
                      {theme === 'light' ? 'dark_mode' : 'light_mode'}
                    </span>
                    <span>{theme === 'light' ? 'Enable Dark' : 'Enable Light'}</span>
                  </button>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-border-subtle dark:border-slate-800">
                  <div>
                    <h4 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                      Email &amp; WhatsApp Alerts
                    </h4>
                    <p className="font-body-sm text-body-sm text-text-muted mt-0.5">
                      Receive booking invoices and event reminders
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefNotification}
                      onChange={(e) => setPrefNotification(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-10 h-6 bg-surface-container-high dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-mid" />
                  </label>
                </div>

                <div className="flex justify-between items-center py-2">
                  <div>
                    <h4 className="font-label-lg text-label-lg text-on-surface dark:text-white">
                      Site Language
                    </h4>
                  </div>
                  <select
                    value={prefLanguage}
                    onChange={(e) => setPrefLanguage(e.target.value)}
                    className="px-3 py-2 bg-surface-container-low dark:bg-slate-800 rounded-xl font-label-sm text-label-sm text-on-surface dark:text-white"
                  >
                    <option value="English">English</option>
                    <option value="Tamil">Tamil (தமிழ்)</option>
                    <option value="Hindi">Hindi (हिंदी)</option>
                  </select>
                </div>
              </div>

              {/* Support Request Section */}
              <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
                <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
                  <span className="w-1 h-5 rounded-full bg-gradient-to-b from-gradient-start to-gradient-end" />
                  <span>Help &amp; Support Tickets</span>
                </h3>

                <form onSubmit={handleSupportSubmit} className="flex flex-col sm:flex-row gap-2.5">
                  <select
                    value={supportCategory}
                    onChange={(e) => setSupportCategory(e.target.value)}
                    className="px-3.5 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-full font-label-sm text-label-sm"
                  >
                    <option value="Ticketing">Ticketing</option>
                    <option value="Refund">Refund</option>
                    <option value="Payment">Payment</option>
                    <option value="Account">Account</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Describe your issue..."
                    value={supportSubject}
                    onChange={(e) => setSupportSubject(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-full font-body-sm text-body-sm"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm shrink-0"
                  >
                    Raise Ticket
                  </button>
                </form>

                <div className="space-y-2">
                  {supportTickets.slice(0, 4).map((st) => (
                    <div
                      key={st.id}
                      className="p-3 rounded-xl bg-surface-container-low/70 dark:bg-slate-800/60 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-label-md text-label-md text-on-surface dark:text-white">
                          {st.subject}
                        </p>
                        <p className="font-body-sm text-body-sm text-text-muted">
                          {st.id} • {st.category} • {st.createdAt}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high dark:bg-slate-700 font-label-badge text-label-badge uppercase">
                        {st.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Digital QR Ticket Pass Modal */}
      <TicketPassModal
        booking={selectedPassBooking}
        onClose={() => setSelectedPassBooking(null)}
      />
    </div>
  );
};

export default Dashboard;
