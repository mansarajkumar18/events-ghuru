import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import {
  INITIAL_EVENTS,
  INITIAL_ORGANIZERS,
  INITIAL_PROMO_CODES,
  INITIAL_REVIEWS,
  INITIAL_SUPPORT_TICKETS,
  INITIAL_AUDIT_LOGS,
  buildSeatLayout,
} from '../data/seedData';
import { DEFAULT_PLATFORM_SETTINGS } from '../utils/pricing';

export const PlatformContext = createContext();

function loadStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const PlatformProvider = ({ children }) => {
  const { user, bookings, setBookings, addBooking, addNotification } = useContext(AuthContext);

  const [eventsList, setEventsList] = useState(() =>
    loadStored('eg_v2_events', INITIAL_EVENTS)
  );
  const [organizersList, setOrganizersList] = useState(() =>
    loadStored('eg_v2_organizers', INITIAL_ORGANIZERS)
  );
  const [promoCodes, setPromoCodes] = useState(() =>
    loadStored('eg_v2_promos', INITIAL_PROMO_CODES)
  );
  const [reviews, setReviews] = useState(() =>
    loadStored('eg_v2_reviews', INITIAL_REVIEWS)
  );
  const [waitlist, setWaitlist] = useState(() =>
    loadStored('eg_v2_waitlist', [])
  );
  const [supportTickets, setSupportTickets] = useState(() =>
    loadStored('eg_v2_support', INITIAL_SUPPORT_TICKETS)
  );
  const [auditLogs, setAuditLogs] = useState(() =>
    loadStored('eg_v2_audit', INITIAL_AUDIT_LOGS)
  );
  const [platformSettings, setPlatformSettings] = useState(() =>
    loadStored('eg_v2_settings', DEFAULT_PLATFORM_SETTINGS)
  );
  const [followedOrganizers, setFollowedOrganizers] = useState(() =>
    loadStored('eg_v2_follows', [])
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    loadStored('eg_v2_recent', [])
  );
  const [savedSearches, setSavedSearches] = useState(() =>
    loadStored('eg_v2_saved_searches', [])
  );
  const [seatHolds, setSeatHolds] = useState({});

  useEffect(() => {
    localStorage.setItem('eg_v2_events', JSON.stringify(eventsList));
  }, [eventsList]);
  useEffect(() => {
    localStorage.setItem('eg_v2_organizers', JSON.stringify(organizersList));
  }, [organizersList]);
  useEffect(() => {
    localStorage.setItem('eg_v2_promos', JSON.stringify(promoCodes));
  }, [promoCodes]);
  useEffect(() => {
    localStorage.setItem('eg_v2_reviews', JSON.stringify(reviews));
  }, [reviews]);
  useEffect(() => {
    localStorage.setItem('eg_v2_waitlist', JSON.stringify(waitlist));
  }, [waitlist]);
  useEffect(() => {
    localStorage.setItem('eg_v2_support', JSON.stringify(supportTickets));
  }, [supportTickets]);
  useEffect(() => {
    localStorage.setItem('eg_v2_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);
  useEffect(() => {
    localStorage.setItem('eg_v2_settings', JSON.stringify(platformSettings));
  }, [platformSettings]);
  useEffect(() => {
    localStorage.setItem('eg_v2_follows', JSON.stringify(followedOrganizers));
  }, [followedOrganizers]);
  useEffect(() => {
    localStorage.setItem('eg_v2_recent', JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);
  useEffect(() => {
    localStorage.setItem('eg_v2_saved_searches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  // Periodically expire stale seat holds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setSeatHolds((prev) => {
        let changed = false;
        const next = {};
        Object.keys(prev).forEach((evId) => {
          if (prev[evId].expiresAt > now) {
            next[evId] = prev[evId];
          } else {
            changed = true;
          }
        });
        return changed ? next : prev;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const appendAudit = useCallback((actor, action, entity, details) => {
    const entry = {
      id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      actor: actor || 'Guest',
      action,
      entity,
      details,
      timestamp: new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setAuditLogs((prev) => [entry, ...prev].slice(0, 100));
  }, []);

  const recordRecentEvent = useCallback((eventId) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== eventId);
      return [eventId, ...filtered].slice(0, 6);
    });
  }, []);

  const toggleFollowOrganizer = (organizerId, organizerName) => {
    setFollowedOrganizers((prev) => {
      const exists = prev.includes(organizerId);
      const next = exists
        ? prev.filter((id) => id !== organizerId)
        : [...prev, organizerId];
      addNotification(
        exists ? 'Unfollowed Organizer' : 'Following Organizer',
        exists
          ? `You unfollowed ${organizerName}.`
          : `You will get updates when ${organizerName} lists new events.`
      );
      return next;
    });
  };

  const saveSearchQuery = (queryObj) => {
    const label = [queryObj.search, queryObj.category, queryObj.city]
      .filter(Boolean)
      .join(' • ') || 'All Events';
    const entry = {
      id: `sr-${Date.now()}`,
      label,
      ...queryObj,
    };
    setSavedSearches((prev) => {
      const deduped = prev.filter((item) => item.label !== label);
      return [entry, ...deduped].slice(0, 6);
    });
    addNotification('Search Saved', `"${label}" added to your saved searches.`);
  };

  const removeSavedSearch = (id) => {
    setSavedSearches((prev) => prev.filter((s) => s.id !== id));
  };

  // Seat Hold Operations
  const holdSeats = (eventId, seatIds) => {
    const event = eventsList.find((e) => e.id === eventId);
    if (!event || !event.seatLayout) return { ok: false, error: 'Seating not configured' };

    const unavailable = event.seatLayout.seats.filter(
      (s) => seatIds.includes(s.id) && s.status !== 'Available'
    );
    if (unavailable.length > 0) {
      return { ok: false, error: 'One or more selected seats are no longer available.' };
    }

    const expiresAt = Date.now() + (platformSettings.holdDurationSeconds || 300) * 1000;
    setSeatHolds((prev) => ({
      ...prev,
      [eventId]: { seatIds, expiresAt },
    }));
    appendAudit(user?.email || 'Attendee', 'SEAT_HOLD', event.title, `Held seats: ${seatIds.join(', ')}`);
    return { ok: true, expiresAt };
  };

  const releaseSeatHold = (eventId) => {
    setSeatHolds((prev) => {
      if (!prev[eventId]) return prev;
      const copy = { ...prev };
      delete copy[eventId];
      return copy;
    });
  };

  // Complete Checkout & Issue Individual QR Tickets
  const completeOrder = ({
    event,
    sessionLabel,
    tierId,
    tierName,
    quantity,
    seatIds = [],
    breakdown,
    promoCodeUsed = '',
    paymentMethod = 'UPI',
    billingEmail,
    billingPhone,
    attendeeName,
  }) => {
    const bookingCode = `EGBK-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticketCount = seatIds.length > 0 ? seatIds.length : quantity;

    const issuedTickets = Array.from({ length: ticketCount }, (_, idx) => {
      const suffix = idx + 1;
      const ticketId = `EGTK-${bookingCode.replace('EGBK-', '')}-${suffix}`;
      return {
        ticketId,
        qrToken: `EGQR-${event.id}-${bookingCode.replace('EGBK-', '')}-${suffix}`,
        seatLabel: seatIds[idx] || `GA-${suffix}`,
        tierName,
        status: 'Valid',
        checkedInAt: null,
      };
    });

    // Update Event Inventory & Seat Map atomically
    setEventsList((prev) =>
      prev.map((ev) => {
        if (ev.id !== event.id) return ev;
        const updatedTiers = (ev.ticketTypes || []).map((t) =>
          t.id === tierId
            ? { ...t, soldQty: Math.min(t.totalQty, t.soldQty + ticketCount) }
            : t
        );
        let updatedSeatLayout = ev.seatLayout;
        if (ev.seatLayout && seatIds.length > 0) {
          updatedSeatLayout = {
            ...ev.seatLayout,
            seats: ev.seatLayout.seats.map((s) =>
              seatIds.includes(s.id) ? { ...s, status: 'Sold' } : s
            ),
          };
        }
        return { ...ev, ticketTypes: updatedTiers, seatLayout: updatedSeatLayout };
      })
    );

    if (promoCodeUsed) {
      setPromoCodes((prev) =>
        prev.map((p) =>
          p.code.toUpperCase() === promoCodeUsed.toUpperCase()
            ? { ...p, usedCount: p.usedCount + 1 }
            : p
        )
      );
    }

    releaseSeatHold(event.id);

    const newBooking = addBooking({
      bookingCode,
      eventId: event.id,
      organizerId: event.organizerId,
      eventTitle: event.title,
      eventImage: event.image,
      eventDate: sessionLabel || event.date,
      eventTime: event.time,
      eventVenue: event.venue,
      ticketsCount: ticketCount,
      seatTier: tierName,
      seatIds,
      subtotal: breakdown.subtotal,
      convenienceFee: breakdown.convenienceFee,
      gst: breakdown.gst,
      discount: breakdown.discount,
      totalPrice: breakdown.total,
      platformCommission: breakdown.platformCommission,
      organizerNet: breakdown.organizerNet,
      promoCodeUsed,
      paymentMethod,
      billingEmail,
      billingPhone,
      attendeeName: attendeeName || user?.name || 'Guest Attendee',
      tickets: issuedTickets,
    });

    appendAudit(
      billingEmail || user?.email || 'Attendee',
      'BOOKING_CONFIRMED',
      `${event.title} (${bookingCode})`,
      `${ticketCount} ticket(s) via ${paymentMethod} • Total ₹${breakdown.total}`
    );

    return newBooking;
  };

  // Request Cancellation & Refund
  const requestBookingRefund = (bookingId, reason = 'Schedule conflict') => {
    let refundedBooking = null;
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== bookingId || b.status === 'Refunded') return b;
        refundedBooking = {
          ...b,
          status: 'Refunded',
          refundReason: reason,
          refundedAt: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
          tickets: (b.tickets || []).map((t) => ({ ...t, status: 'Cancelled' })),
        };
        return refundedBooking;
      })
    );

    if (refundedBooking) {
      // Return seats & inventory
      setEventsList((prev) =>
        prev.map((ev) => {
          if (ev.id !== refundedBooking.eventId) return ev;
          const updatedSeatLayout =
            ev.seatLayout && refundedBooking.seatIds?.length
              ? {
                  ...ev.seatLayout,
                  seats: ev.seatLayout.seats.map((s) =>
                    refundedBooking.seatIds.includes(s.id)
                      ? { ...s, status: 'Available' }
                      : s
                  ),
                }
              : ev.seatLayout;
          return { ...ev, seatLayout: updatedSeatLayout };
        })
      );
      addNotification(
        'Refund Processed',
        `Booking ${refundedBooking.bookingCode} refunded (₹${refundedBooking.totalPrice}).`
      );
      appendAudit(
        user?.email || 'Attendee',
        'BOOKING_REFUNDED',
        refundedBooking.bookingCode,
        `Reason: ${reason}`
      );
    }
  };

  // Atomic Ticket QR Check-In (Organizer Gate Scanner)
  const checkInTicket = (eventId, codeInput) => {
    const clean = (codeInput || '').trim().toUpperCase();
    if (!clean) {
      return { ok: false, state: 'INVALID', message: 'Enter or scan a valid Ticket ID / QR Token.' };
    }

    let matchedBooking = null;
    let matchedTicket = null;

    for (const b of bookings) {
      const tickets = b.tickets || [];
      for (const t of tickets) {
        if (
          t.ticketId.toUpperCase() === clean ||
          t.qrToken.toUpperCase() === clean ||
          b.bookingCode.toUpperCase() === clean
        ) {
          matchedBooking = b;
          matchedTicket = t;
          break;
        }
      }
      if (matchedTicket) break;
    }

    if (!matchedBooking || !matchedTicket) {
      return { ok: false, state: 'NOT_FOUND', message: `No ticket found matching "${clean}".` };
    }

    if (matchedBooking.eventId !== eventId) {
      return {
        ok: false,
        state: 'WRONG_EVENT',
        message: `Ticket belongs to "${matchedBooking.eventTitle}", not the selected event.`,
      };
    }

    if (matchedBooking.status === 'Refunded' || matchedTicket.status === 'Cancelled') {
      return { ok: false, state: 'CANCELLED', message: 'This ticket was cancelled/refunded.' };
    }

    if (matchedTicket.status === 'Checked In') {
      return {
        ok: false,
        state: 'ALREADY_USED',
        message: `Duplicate scan! Already checked in at ${matchedTicket.checkedInAt}.`,
      };
    }

    const nowStr = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id !== matchedBooking.id) return b;
        return {
          ...b,
          tickets: (b.tickets || []).map((t) =>
            t.ticketId === matchedTicket.ticketId
              ? { ...t, status: 'Checked In', checkedInAt: nowStr }
              : t
          ),
        };
      })
    );

    appendAudit(
      'Gate Staff',
      'TICKET_CHECKIN',
      matchedTicket.ticketId,
      `Checked in for ${matchedBooking.eventTitle} (Seat ${matchedTicket.seatLabel})`
    );

    return {
      ok: true,
      state: 'SUCCESS',
      message: `Valid entry! ${matchedBooking.attendeeName || 'Guest'} • ${matchedTicket.tierName} (${matchedTicket.seatLabel})`,
      ticket: matchedTicket,
    };
  };

  // Waitlist
  const joinWaitlist = (eventId, tierName, email) => {
    const entry = {
      id: `wl-${Date.now()}`,
      eventId,
      tierName,
      email: email || user?.email || 'guest@eventsghuru.com',
      joinedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Waiting',
    };
    setWaitlist((prev) => [entry, ...prev]);
    addNotification('Joined Waitlist', `We will notify ${entry.email} if ${tierName} tickets open up.`);
    return entry;
  };

  // Reviews
  const submitReview = (eventId, rating, comment) => {
    const newRev = {
      id: `rev-${Date.now()}`,
      eventId,
      userName: user?.name || 'Verified Attendee',
      city: 'India',
      rating,
      comment,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setReviews((prev) => [newRev, ...prev]);
    addNotification('Review Submitted', 'Your review is pending moderation and will appear shortly.');
    appendAudit(user?.email || 'User', 'REVIEW_SUBMITTED', eventId, `${rating}★ review submitted`);
    return newRev;
  };

  const moderateReview = (reviewId, status) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, status } : r))
    );
    appendAudit('Admin', 'REVIEW_MODERATED', reviewId, `Set status to ${status}`);
  };

  // Organizer CRUD & Lifecycle
  const upsertEvent = (eventPayload) => {
    const isEdit = eventsList.some((e) => e.id === eventPayload.id);
    if (isEdit) {
      setEventsList((prev) =>
        prev.map((e) => (e.id === eventPayload.id ? { ...e, ...eventPayload } : e))
      );
      appendAudit('Organizer', 'EVENT_UPDATED', eventPayload.title, `Status: ${eventPayload.status}`);
    } else {
      const seatLayout = eventPayload.hasSeating
        ? eventPayload.seatLayout || buildSeatLayout({ basePrice: eventPayload.price })
        : null;
      const created = {
        ...eventPayload,
        seatLayout,
      };
      setEventsList((prev) => [created, ...prev]);
      appendAudit('Organizer', 'EVENT_CREATED', created.title, `Status: ${created.status}`);
    }
    addNotification(
      isEdit ? 'Event Updated' : 'Event Saved',
      `${eventPayload.title} is now ${eventPayload.status}.`
    );
  };

  const updateEventStatus = (eventId, status, note = '') => {
    const target = eventsList.find((e) => e.id === eventId);
    setEventsList((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, status, moderationNote: note || e.moderationNote }
          : e
      )
    );
    if (target) {
      appendAudit('Operations', 'EVENT_STATUS_CHANGE', target.title, `Changed to ${status}${note ? ` (${note})` : ''}`);
      if (status === 'Cancelled' || status === 'Postponed') {
        addNotification(
          `Event ${status}`,
          `${target.title} has been marked ${status}. Affected ticket holders notified.`
        );
      }
    }
  };

  const toggleEventPromoted = (eventId) => {
    setEventsList((prev) =>
      prev.map((e) => (e.id === eventId ? { ...e, promoted: !e.promoted } : e))
    );
  };

  const upsertOrganizer = (orgPayload) => {
    const exists = organizersList.some((o) => o.id === orgPayload.id);
    if (exists) {
      setOrganizersList((prev) =>
        prev.map((o) => (o.id === orgPayload.id ? { ...o, ...orgPayload } : o))
      );
    } else {
      setOrganizersList((prev) => [orgPayload, ...prev]);
    }
    addNotification('Organizer Saved', `${orgPayload.name} profile updated.`);
    appendAudit('Organizer', 'ORG_PROFILE_SAVED', orgPayload.name, 'Updated onboarding & payout details');
  };

  const verifyOrganizer = (orgId, verificationStatus) => {
    setOrganizersList((prev) =>
      prev.map((o) => (o.id === orgId ? { ...o, verificationStatus } : o))
    );
    appendAudit('Admin', 'ORG_VERIFICATION', orgId, `Set status to ${verificationStatus}`);
  };

  const createPromoCode = (promo) => {
    const newPromo = {
      id: `promo-${Date.now()}`,
      usedCount: 0,
      active: true,
      ...promo,
      code: promo.code.toUpperCase().trim(),
    };
    setPromoCodes((prev) => [newPromo, ...prev]);
    appendAudit('Organizer/Admin', 'PROMO_CREATED', newPromo.code, newPromo.label);
    return newPromo;
  };

  const togglePromoActive = (promoId) => {
    setPromoCodes((prev) =>
      prev.map((p) => (p.id === promoId ? { ...p, active: !p.active } : p))
    );
  };

  // Support Tickets
  const createSupportTicket = ({ subject, category, priority = 'Medium' }) => {
    const ticket = {
      id: `SUP-${Math.floor(1000 + Math.random() * 9000)}`,
      userEmail: user?.email || 'guest@eventsghuru.com',
      subject,
      category,
      priority,
      status: 'Open',
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSupportTickets((prev) => [ticket, ...prev]);
    addNotification('Support Ticket Created', `Ticket ${ticket.id} submitted.`);
    appendAudit(ticket.userEmail, 'SUPPORT_CREATED', ticket.id, subject);
    return ticket;
  };

  const updateSupportStatus = (ticketId, status) => {
    setSupportTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status } : t))
    );
    appendAudit('Admin', 'SUPPORT_UPDATED', ticketId, `Status -> ${status}`);
  };

  const updatePlatformSettings = (partial) => {
    setPlatformSettings((prev) => ({ ...prev, ...partial }));
    appendAudit('Admin', 'SETTINGS_UPDATED', 'PlatformConfig', JSON.stringify(partial));
  };

  return (
    <PlatformContext.Provider
      value={{
        eventsList,
        setEventsList,
        organizersList,
        promoCodes,
        reviews,
        waitlist,
        supportTickets,
        auditLogs,
        platformSettings,
        followedOrganizers,
        recentlyViewedIds,
        savedSearches,
        seatHolds,
        recordRecentEvent,
        toggleFollowOrganizer,
        saveSearchQuery,
        removeSavedSearch,
        holdSeats,
        releaseSeatHold,
        completeOrder,
        requestBookingRefund,
        checkInTicket,
        joinWaitlist,
        submitReview,
        moderateReview,
        upsertEvent,
        updateEventStatus,
        toggleEventPromoted,
        upsertOrganizer,
        verifyOrganizer,
        createPromoCode,
        togglePromoActive,
        createSupportTicket,
        updateSupportStatus,
        updatePlatformSettings,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};
