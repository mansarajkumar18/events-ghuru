/**
 * Pure pricing and settlement helpers for EventsGhuru ticketing.
 */

export const DEFAULT_PLATFORM_SETTINGS = {
  convenienceFeePercent: 6,
  gstPercent: 18, // Applied on convenience fee
  commissionPercent: 8,
  requireEventModeration: false,
  holdDurationSeconds: 300, // 5 minutes temporary hold
};

/**
 * Validate and calculate promo discount for a given subtotal.
 */
export function calculatePromoDiscount(promo, subtotal, eventId) {
  if (!promo || !promo.active) return 0;
  if (promo.eventId && promo.eventId !== 'ALL' && promo.eventId !== eventId) {
    return 0;
  }
  if (promo.maxUses && promo.usedCount >= promo.maxUses) {
    return 0;
  }
  if (subtotal <= 0) return 0;

  if (promo.type === 'percent') {
    const raw = Math.round((subtotal * promo.value) / 100);
    return promo.maxDiscount ? Math.min(raw, promo.maxDiscount) : raw;
  }
  if (promo.type === 'fixed') {
    return Math.min(promo.value, subtotal);
  }
  return 0;
}

/**
 * Full transparent checkout price breakdown.
 */
export function calculateCheckoutBreakdown({
  unitPrice,
  quantity,
  seatsTotal = null,
  promo = null,
  eventId = null,
  settings = DEFAULT_PLATFORM_SETTINGS,
}) {
  const subtotal = seatsTotal !== null ? seatsTotal : unitPrice * quantity;
  if (subtotal === 0) {
    return {
      subtotal: 0,
      convenienceFee: 0,
      gst: 0,
      discount: 0,
      total: 0,
      platformCommission: 0,
      organizerNet: 0,
    };
  }

  const discount = calculatePromoDiscount(promo, subtotal, eventId);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const convenienceFee = Math.round(
    (discountedSubtotal * (settings.convenienceFeePercent ?? 6)) / 100
  );
  const gst = Math.round(
    (convenienceFee * (settings.gstPercent ?? 18)) / 100
  );
  const total = discountedSubtotal + convenienceFee + gst;
  const platformCommission = Math.round(
    (discountedSubtotal * (settings.commissionPercent ?? 8)) / 100
  );
  const organizerNet = Math.max(0, discountedSubtotal - platformCommission);

  return {
    subtotal,
    convenienceFee,
    gst,
    discount,
    total,
    platformCommission,
    organizerNet,
  };
}
