import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlatformContext } from '../context/PlatformContext';

const AdminPortal = () => {
  const { bookings } = useContext(AuthContext);
  const {
    eventsList,
    organizersList,
    reviews,
    supportTickets,
    auditLogs,
    platformSettings,
    updateEventStatus,
    toggleEventPromoted,
    verifyOrganizer,
    moderateReview,
    updateSupportStatus,
    updatePlatformSettings,
    requestBookingRefund,
  } = useContext(PlatformContext);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [bookingSearch, setBookingSearch] = useState('');

  const validBookings = bookings.filter((b) => b.status !== 'Refunded');
  const totalGmv = validBookings.reduce((s, b) => s + Number(b.totalPrice || 0), 0);
  const totalCommission = validBookings.reduce(
    (s, b) =>
      s +
      Number(
        b.platformCommission ??
          Math.round((b.totalPrice || 0) * (platformSettings.commissionPercent / 100))
      ),
    0
  );
  const pendingReviews = reviews.filter((r) => r.status === 'Pending');
  const openSupport = supportTickets.filter((s) => s.status !== 'Resolved');

  const filteredBookings = bookings.filter(
    (b) =>
      !bookingSearch ||
      b.bookingCode?.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      b.eventTitle?.toLowerCase().includes(bookingSearch.toLowerCase()) ||
      (b.billingEmail || '').toLowerCase().includes(bookingSearch.toLowerCase())
  );

  const navTabs = [
    { id: 'dashboard', label: 'Platform Overview', icon: 'analytics' },
    { id: 'events', label: 'Event Moderation', icon: 'fact_check' },
    { id: 'organizers', label: 'Organizer KYC', icon: 'verified_user' },
    { id: 'bookings', label: 'Bookings & Refunds', icon: 'payments' },
    {
      id: 'reviews',
      label: `Reviews (${pendingReviews.length})`,
      icon: 'rate_review',
    },
    {
      id: 'support',
      label: `Support (${openSupport.length})`,
      icon: 'support_agent',
    },
    { id: 'settings', label: 'Fees & Settings', icon: 'settings' },
    { id: 'audit', label: 'Audit Logs', icon: 'history' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg select-none space-y-6">
      {/* Admin Header */}
      <div className="rounded-3xl bg-surface-dark text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-lg">
        <div>
          <span className="px-2.5 py-0.5 rounded-full bg-badge-promoted text-white font-label-badge text-label-badge uppercase tracking-wider">
            Admin Operations Console
          </span>
          <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-white font-extrabold mt-1">
            EventsGhuru Platform Control
          </h1>
          <p className="font-body-sm text-body-sm text-white/70">
            Moderation, KYC verification, commission rules, refunds, support &amp; audit trail.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/organizer"
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-label-sm text-label-sm"
          >
            Organizer Portal →
          </Link>
          <Link
            to="/"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-gradient-start to-gradient-end text-white font-label-sm text-label-sm"
          >
            Customer App
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar */}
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

        {/* Main Content */}
        <div className="lg:col-span-4 space-y-6">
          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-5 animate-fade-in">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    label: 'Platform GMV',
                    value: `₹${totalGmv.toLocaleString('en-IN')}`,
                    icon: 'payments',
                  },
                  {
                    label: 'Commission Earned',
                    value: `₹${totalCommission.toLocaleString('en-IN')}`,
                    icon: 'account_balance',
                  },
                  {
                    label: 'Active Events',
                    value: eventsList.filter((e) => e.status === 'Published').length,
                    icon: 'event_available',
                  },
                  {
                    label: 'Open Support',
                    value: openSupport.length,
                    icon: 'support_agent',
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm space-y-1"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-label-badge text-label-badge text-text-muted uppercase">
                        {kpi.label}
                      </span>
                      <span className="material-symbols-outlined text-[20px] text-primary dark:text-gradient-end">
                        {kpi.icon}
                      </span>
                    </div>
                    <p className="font-headline-md text-headline-md font-extrabold">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm space-y-3">
                <h3 className="font-headline-sm text-headline-sm font-bold">
                  Recent Platform Audit Activity
                </h3>
                <div className="space-y-2">
                  {auditLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-xl bg-surface-container-low/70 dark:bg-slate-800/70 flex items-center justify-between gap-3 font-body-sm text-body-sm"
                    >
                      <div>
                        <span className="font-label-badge text-label-badge text-primary-container uppercase mr-2">
                          {log.action}
                        </span>
                        <span className="font-semibold">{log.entity}</span> —{' '}
                        <span className="text-text-muted">{log.details}</span>
                      </div>
                      <span className="font-label-badge text-label-badge text-text-muted shrink-0">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. EVENT MODERATION */}
          {activeTab === 'events' && (
            <div className="space-y-3 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Event Moderation &amp; Featured Controls
              </h2>
              {eventsList.map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-badge text-label-badge uppercase">
                        {ev.status || 'Published'}
                      </span>
                      {ev.promoted && (
                        <span className="px-2 py-0.5 rounded-full bg-badge-promoted text-white font-label-badge text-label-badge uppercase">
                          Featured
                        </span>
                      )}
                      <span className="font-label-badge text-label-badge text-text-muted">
                        {ev.city} • {ev.organizer}
                      </span>
                    </div>
                    <h4 className="font-headline-sm text-headline-sm font-bold mt-1">
                      {ev.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateEventStatus(ev.id, 'Published')}
                      className="px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 font-label-sm text-label-sm"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateEventStatus(ev.id, 'Rejected', 'Policy check required')
                      }
                      className="px-3 py-1.5 rounded-full bg-rating-gold/15 text-tertiary font-label-sm text-label-sm"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={() => updateEventStatus(ev.id, 'Suspended')}
                      className="px-3 py-1.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm"
                    >
                      Suspend
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleEventPromoted(ev.id)}
                      className="px-3 py-1.5 rounded-full bg-primary-fixed text-primary font-label-sm text-label-sm"
                    >
                      {ev.promoted ? 'Unfeature' : 'Feature'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. ORGANIZER KYC VERIFICATION */}
          {activeTab === 'organizers' && (
            <div className="space-y-3 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Organizer Verification &amp; Payout Readiness
              </h2>
              {organizersList.map((org) => (
                <div
                  key={org.id}
                  className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-headline-sm text-headline-sm font-bold">
                        {org.name}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded-full font-label-badge text-label-badge uppercase ${
                          org.verificationStatus === 'Verified'
                            ? 'bg-emerald-500/15 text-emerald-600'
                            : org.verificationStatus === 'Suspended'
                            ? 'bg-error-container text-on-error-container'
                            : 'bg-rating-gold/20 text-tertiary'
                        }`}
                      >
                        {org.verificationStatus}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      {org.email} • KYC: {org.kycDoc} • Payout: {org.payoutAccount}
                    </p>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => verifyOrganizer(org.id, 'Verified')}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 font-label-sm text-label-sm"
                    >
                      Verify KYC
                    </button>
                    <button
                      type="button"
                      onClick={() => verifyOrganizer(org.id, 'Suspended')}
                      className="px-3.5 py-1.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm"
                    >
                      Suspend
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. BOOKINGS & REFUNDS */}
          {activeTab === 'bookings' && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-headline-md text-headline-md font-extrabold">
                  Bookings, Payments &amp; Refunds
                </h2>
                <input
                  type="text"
                  placeholder="Lookup booking code or email..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  className="px-4 py-2 rounded-full bg-surface-container-lowest dark:bg-slate-900 shadow-xs font-body-sm text-body-sm"
                />
              </div>

              <div className="space-y-2.5">
                {filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-label-lg text-label-lg">
                        <span className="font-mono text-primary-container">
                          {b.bookingCode}
                        </span>{' '}
                        • {b.eventTitle}
                      </p>
                      <p className="font-body-sm text-body-sm text-text-muted">
                        {b.billingEmail || 'Attendee'} • {b.ticketsCount}× {b.seatTier} •
                        Fee: ₹{b.convenienceFee ?? 0} • GST: ₹{b.gst ?? 0}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg font-extrabold">
                        ₹{b.totalPrice}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-badge text-label-badge uppercase">
                        {b.status}
                      </span>
                      {b.status !== 'Refunded' && (
                        <button
                          type="button"
                          onClick={() =>
                            requestBookingRefund(b.id, 'Admin processed refund')
                          }
                          className="px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-badge text-label-badge"
                        >
                          Force Refund
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. REVIEWS MODERATION */}
          {activeTab === 'reviews' && (
            <div className="space-y-3 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Attendee Reviews Moderation
              </h2>
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-lg text-label-lg">{rev.userName}</span>
                      <span className="text-rating-gold font-label-sm text-label-sm">
                        ★ {rev.rating}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-surface-container-low dark:bg-slate-800 font-label-badge text-label-badge uppercase">
                        {rev.status}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-text-muted mt-1">
                      “{rev.comment}”
                    </p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => moderateReview(rev.id, 'Approved')}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 font-label-sm text-label-sm"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => moderateReview(rev.id, 'Hidden')}
                      className="px-3.5 py-1.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm"
                    >
                      Hide
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. SUPPORT ESCALATIONS */}
          {activeTab === 'support' && (
            <div className="space-y-3 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Support &amp; Dispute Tickets
              </h2>
              {supportTickets.map((st) => (
                <div
                  key={st.id}
                  className="p-4 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-label-lg text-label-lg">
                      {st.id} • {st.subject}
                    </p>
                    <p className="font-body-sm text-body-sm text-text-muted">
                      {st.userEmail} • {st.category} • Priority: {st.priority}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {['Open', 'In Progress', 'Resolved'].map((statusOpt) => (
                      <button
                        key={statusOpt}
                        type="button"
                        onClick={() => updateSupportStatus(st.id, statusOpt)}
                        className={`px-3 py-1 rounded-full font-label-badge text-label-badge ${
                          st.status === statusOpt
                            ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-white'
                            : 'bg-surface-container-low dark:bg-slate-800 text-text-muted'
                        }`}
                      >
                        {statusOpt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 7. FEES, TAXES & FEATURE FLAGS */}
          {activeTab === 'settings' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Platform Commission, Taxes &amp; Policy Flags
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Convenience Fee (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="25"
                    value={platformSettings.convenienceFeePercent}
                    onChange={(e) =>
                      updatePlatformSettings({
                        convenienceFeePercent: Number(e.target.value),
                      })
                    }
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    GST on Fee (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="28"
                    value={platformSettings.gstPercent}
                    onChange={(e) =>
                      updatePlatformSettings({ gstPercent: Number(e.target.value) })
                    }
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Organizer Commission (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={platformSettings.commissionPercent}
                    onChange={(e) =>
                      updatePlatformSettings({
                        commissionPercent: Number(e.target.value),
                      })
                    }
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-label-badge text-label-badge text-text-muted uppercase">
                    Seat Hold Duration (Seconds)
                  </label>
                  <input
                    type="number"
                    min="60"
                    max="900"
                    value={platformSettings.holdDurationSeconds}
                    onChange={(e) =>
                      updatePlatformSettings({
                        holdDurationSeconds: Number(e.target.value),
                      })
                    }
                    className="w-full mt-1 px-4 py-2.5 bg-surface-container-low dark:bg-slate-800 rounded-xl"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low dark:bg-slate-800 cursor-pointer">
                <div>
                  <p className="font-label-lg text-label-lg">
                    Require Admin Moderation Before Publishing
                  </p>
                  <p className="font-body-sm text-body-sm text-text-muted">
                    When enabled, new organizer events enter Submitted for Review before going live.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={platformSettings.requireEventModeration}
                  onChange={(e) =>
                    updatePlatformSettings({
                      requireEventModeration: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-gradient-mid"
                />
              </label>
            </div>
          )}

          {/* 8. AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="bg-surface-container-lowest dark:bg-slate-900 p-5 sm:p-6 rounded-3xl shadow-sm space-y-3 animate-fade-in">
              <h2 className="font-headline-md text-headline-md font-extrabold">
                Immutable Audit Log ({auditLogs.length})
              </h2>
              <div className="space-y-2 max-h-[500px] overflow-y-auto no-scrollbar">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-surface-container-low/70 dark:bg-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-body-sm text-body-sm"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary font-label-badge text-label-badge uppercase mr-2">
                        {log.action}
                      </span>
                      <strong>{log.entity}</strong>
                      <p className="text-text-muted text-xs mt-0.5">
                        Actor: {log.actor} • {log.details}
                      </p>
                    </div>
                    <span className="font-label-badge text-label-badge text-text-muted shrink-0">
                      {log.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;
