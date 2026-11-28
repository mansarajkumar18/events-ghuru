import React from 'react';
import QRCodeSVG from './QRCodeSVG';

const TicketPassModal = ({ booking, onClose }) => {
  if (!booking) return null;

  const tickets =
    booking.tickets && booking.tickets.length > 0
      ? booking.tickets
      : [
          {
            ticketId: `EGTK-${booking.bookingCode?.replace('EGBK-', '') || '1001'}-1`,
            qrToken: `EGQR-${booking.eventId}-${booking.bookingCode}-1`,
            seatLabel: booking.seatIds?.[0] || 'GA-1',
            tierName: booking.seatTier,
            status: booking.status === 'Refunded' ? 'Cancelled' : 'Valid',
          },
        ];

  const handleSharePass = () => {
    const shareText = `EventsGhuru Ticket • ${booking.eventTitle} (${booking.eventDate}) • Code: ${booking.bookingCode}`;
    if (navigator.share) {
      navigator.share({ title: booking.eventTitle, text: shareText }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Ticket summary copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dark/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-surface-container-lowest dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
        <div className="p-5 bg-surface-container-low dark:bg-slate-800 flex items-center justify-between shrink-0">
          <div>
            <span className="font-label-badge text-label-badge text-primary-container uppercase tracking-wider">
              Digital E-Ticket Pass
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold line-clamp-1">
              {booking.eventTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 flex items-center justify-center text-on-surface-variant dark:text-slate-300"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-5 overflow-y-auto no-scrollbar space-y-4">
          <div className="p-4 rounded-2xl bg-surface-dark text-white space-y-2">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="font-body-sm text-body-sm text-white/70">
                  {booking.eventDate} • {booking.eventTime}
                </p>
                <p className="font-label-md text-label-md text-white mt-0.5">
                  {booking.eventVenue}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/15 font-label-badge text-label-badge uppercase">
                {booking.bookingCode}
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/10 font-body-sm text-body-sm text-white/80">
              <span>{booking.ticketsCount} Admission(s)</span>
              <span>Paid: ₹{Number(booking.totalPrice || 0).toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Individual Entitlement QR Cards */}
          <div className="space-y-3">
            {tickets.map((t, index) => (
              <div
                key={t.ticketId}
                className="p-4 rounded-2xl bg-surface-container-low dark:bg-slate-800 flex items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-label-badge text-label-badge text-primary dark:text-gradient-end uppercase">
                      Pass {index + 1} of {tickets.length}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-label-badge text-label-badge uppercase ${
                        t.status === 'Checked In'
                          ? 'bg-primary-fixed text-primary'
                          : t.status === 'Cancelled'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <p className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold">
                    {t.tierName} • Seat {t.seatLabel}
                  </p>
                  <p className="font-mono text-xs text-text-muted truncate">
                    ID: {t.ticketId}
                  </p>
                  <p className="font-mono text-[10px] text-text-muted/80 truncate">
                    Token: {t.qrToken}
                  </p>
                </div>

                <div className="p-2 rounded-xl bg-white shadow-xs shrink-0">
                  <QRCodeSVG value={t.qrToken} size={84} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-surface-container-low dark:bg-slate-800 flex gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSharePass}
            className="flex-1 py-2.5 rounded-full bg-surface-container-lowest dark:bg-slate-900 text-on-surface dark:text-white font-label-md text-label-md flex items-center justify-center gap-1.5 shadow-xs"
          >
            <span className="material-symbols-outlined text-[18px]">share</span>
            <span>Share Pass</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-md text-label-md flex items-center justify-center gap-1.5 shadow-md"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>Print / PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketPassModal;
