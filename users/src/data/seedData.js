import { events as baseEvents, testimonials } from './eventsData';

/**
 * Build a reusable seat-map matrix for assigned-seating events.
 */
export function buildSeatLayout({
  basePrice = 499,
  rows = ['A', 'B', 'C', 'D', 'E', 'F'],
  cols = 10,
  soldSeats = ['A4', 'A5', 'B3', 'B4', 'C6'],
  reservedSeats = ['A1', 'A10'],
  blockedSeats = ['F1', 'F10'],
}) {
  const seats = [];
  rows.forEach((rowLabel, rIdx) => {
    const zone =
      rIdx === 0
        ? 'VIP'
        : rIdx <= 2
        ? 'Premium'
        : 'Regular';
    const price =
      zone === 'VIP'
        ? Math.round(basePrice * 2.2)
        : zone === 'Premium'
        ? Math.round(basePrice * 1.5)
        : basePrice;

    for (let c = 1; c <= cols; c += 1) {
      const id = `${rowLabel}${c}`;
      const isAccessible = rowLabel === rows[rows.length - 1] && (c === 4 || c === 7);
      let status = 'Available';
      if (soldSeats.includes(id)) status = 'Sold';
      else if (reservedSeats.includes(id)) status = 'Reserved';
      else if (blockedSeats.includes(id)) status = 'Blocked';

      seats.push({
        id,
        row: rowLabel,
        col: c,
        zone,
        price,
        status,
        isAccessible,
      });
    }
  });

  return {
    rows,
    cols,
    stageLabel: 'MAIN STAGE / ARENA',
    seats,
  };
}

const SEATING_EVENT_IDS = new Set([
  'ev-chennai-1',
  'ev-chennai-2',
  'ev-chennai-3',
  'ev-chennai-5',
  'ev-chennai-7',
  'ev-blr-5',
  'ev-blr-6',
  'ev-mumbai-1',
  'ev-mumbai-2',
  'ev-mumbai-6',
  'ev-hyd-2',
]);

export const INITIAL_ORGANIZERS = [
  {
    id: 'org-bms',
    name: 'BookMyShow Live',
    initials: 'B',
    city: 'Mumbai',
    email: 'hosts@bookmyshowlive.in',
    phone: '+91 22 6144 5050',
    rating: 4.8,
    eventsCount: 1200,
    verificationStatus: 'Verified',
    kycDoc: 'GSTIN-27AABCB1234D1Z5',
    payoutAccount: 'HDFC •••• 4821',
    bio: 'India’s premier live concert, stadium tour, and theatrical production partner.',
  },
  {
    id: 'org-paytm',
    name: 'Paytm Insider',
    initials: 'P',
    city: 'Chennai',
    email: 'events@insider.in',
    phone: '+91 44 4910 2200',
    rating: 4.7,
    eventsCount: 890,
    verificationStatus: 'Verified',
    kycDoc: 'GSTIN-33AAACP9876E1Z2',
    payoutAccount: 'ICICI •••• 9104',
    bio: 'Curating stand-up comedy specials, festivals, and cultural experiences across India.',
  },
  {
    id: 'org-eventurus',
    name: 'Eventurus',
    initials: 'E',
    city: 'Bengaluru',
    email: 'team@eventurus.co',
    phone: '+91 80 4120 7788',
    rating: 4.9,
    eventsCount: 340,
    verificationStatus: 'Verified',
    kycDoc: 'GSTIN-29AABCE5512K1Z8',
    payoutAccount: 'AXIS •••• 3319',
    bio: 'Tech conferences, founder meetups, and design masterclasses for builders.',
  },
  {
    id: 'org-purple',
    name: 'Purple Octopus',
    initials: 'PO',
    city: 'Chennai',
    email: 'hello@purpleoctopus.in',
    phone: '+91 44 2815 6610',
    rating: 4.6,
    eventsCount: 210,
    verificationStatus: 'Pending',
    kycDoc: 'GSTIN-33AAACP1122M1Z1',
    payoutAccount: 'SBI •••• 7742',
    bio: 'Family carnivals, kids theatre, and interactive weekend experiences.',
  },
];

function mapOrganizerId(organizerName = '') {
  const lower = organizerName.toLowerCase();
  if (lower.includes('bookmyshow')) return 'org-bms';
  if (lower.includes('paytm') || lower.includes('oml') || lower.includes('sunburn')) return 'org-paytm';
  if (lower.includes('purple')) return 'org-purple';
  return 'org-eventurus';
}

export const INITIAL_EVENTS = baseEvents.map((ev, index) => {
  const hasSeating = SEATING_EVENT_IDS.has(ev.id);
  const isSoldOutDemo = index === 11; // Make one tier tight or demo waitlist cleanly
  return {
    ...ev,
    status: 'Published',
    organizerId: mapOrganizerId(ev.organizer),
    venueType: 'Physical',
    timezone: 'IST (UTC+05:30)',
    refundPolicy: 'Full refund up to 48 hours before event start; non-refundable thereafter.',
    highlights: [
      'Instant QR E-Ticket with gate fast-track',
      'Verified organizer & secure UPI/Card checkout',
      `${ev.language} • ${ev.ageLimit}`,
    ],
    sessions: [
      {
        id: `${ev.id}-s1`,
        label: `${ev.date} • ${ev.time}`,
        date: ev.date,
        time: ev.time,
      },
      {
        id: `${ev.id}-s2`,
        label: `Late Evening Encore • 8:30 PM`,
        date: ev.date,
        time: '8:30 PM',
      },
    ],
    ticketTypes: [
      {
        id: `${ev.id}-t-gen`,
        name: 'General Admission',
        category: 'General',
        description: 'Standard entry access to main event zone',
        price: ev.price,
        totalQty: 120,
        soldQty: isSoldOutDemo ? 120 : 42,
        maxPerOrder: 10,
      },
      {
        id: `${ev.id}-t-prem`,
        name: 'Premium Pass',
        category: 'Premium',
        description: 'Priority entry lane + middle-zone prime view',
        price: Math.round(ev.price * 1.8),
        totalQty: 60,
        soldQty: 24,
        maxPerOrder: 8,
      },
      {
        id: `${ev.id}-t-vip`,
        name: 'VIP Lounge',
        category: 'VIP',
        description: 'Front-row zone + complimentary hospitality & lounge',
        price: Math.round(ev.price * 3.5),
        totalQty: 25,
        soldQty: 11,
        maxPerOrder: 4,
      },
    ],
    hasSeating,
    seatLayout: hasSeating
      ? buildSeatLayout({ basePrice: ev.price })
      : null,
  };
});

export const INITIAL_PROMO_CODES = [
  {
    id: 'promo-1',
    code: 'EVENTS20',
    type: 'percent',
    value: 20,
    maxDiscount: 500,
    eventId: 'ALL',
    maxUses: 500,
    usedCount: 124,
    active: true,
    label: '20% OFF up to ₹500',
  },
  {
    id: 'promo-2',
    code: 'WEEKEND100',
    type: 'fixed',
    value: 100,
    maxDiscount: 100,
    eventId: 'ALL',
    maxUses: 300,
    usedCount: 68,
    active: true,
    label: 'Flat ₹100 OFF',
  },
  {
    id: 'promo-3',
    code: 'CARD15',
    type: 'percent',
    value: 15,
    maxDiscount: 350,
    eventId: 'ALL',
    maxUses: 200,
    usedCount: 41,
    active: true,
    label: '15% OFF on Cards/UPI',
  },
];

export const INITIAL_REVIEWS = testimonials.map((t, idx) => ({
  id: `rev-${idx + 1}`,
  eventId: idx === 0 ? 'ev-chennai-1' : idx === 1 ? 'ev-blr-1' : 'ev-mumbai-1',
  userName: t.name,
  city: t.city,
  rating: t.rating,
  comment: t.feedback,
  status: 'Approved',
  createdAt: '26 Jun, 2026',
}));

export const INITIAL_SUPPORT_TICKETS = [
  {
    id: 'SUP-1041',
    userEmail: 'rahul.k@gmail.com',
    subject: 'Unable to download PDF invoice on mobile',
    category: 'Ticketing',
    priority: 'Medium',
    status: 'Open',
    createdAt: '27 Jun, 2026',
  },
  {
    id: 'SUP-1042',
    userEmail: 'hello@purpleoctopus.in',
    subject: 'Organizer KYC verification status inquiry',
    category: 'Organizer Verification',
    priority: 'High',
    status: 'In Progress',
    createdAt: '28 Jun, 2026',
  },
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: 'aud-1',
    actor: 'System',
    action: 'PLATFORM_INIT',
    entity: 'EventsGhuru v2',
    details: 'Initialized multi-surface platform state with 16 published events.',
    timestamp: '27 Jun, 2026 09:00 AM',
  },
];
