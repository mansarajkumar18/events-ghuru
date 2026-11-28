import React, { useState } from 'react';

const STATUS_STYLES = {
  Available:
    'bg-surface-container-lowest dark:bg-slate-800 text-on-surface dark:text-slate-100 ring-1 ring-outline-variant/60 dark:ring-slate-600 hover:ring-gradient-mid cursor-pointer',
  Selected:
    'bg-gradient-to-br from-gradient-start to-gradient-end text-white ring-2 ring-gradient-mid shadow-sm cursor-pointer scale-105',
  Held:
    'bg-rating-gold/25 text-tertiary dark:text-amber-300 ring-1 ring-rating-gold cursor-not-allowed',
  Sold:
    'bg-surface-container-highest dark:bg-slate-700 text-text-muted/60 dark:text-slate-500 cursor-not-allowed opacity-60',
  Reserved:
    'bg-primary-fixed/70 text-primary dark:bg-orange-950/60 dark:text-orange-300 cursor-not-allowed',
  Blocked:
    'bg-surface-dim/70 dark:bg-slate-900 text-text-muted/40 cursor-not-allowed line-through',
};

const SeatMap = ({
  seatLayout,
  selectedSeatIds = [],
  heldSeatIds = [],
  onToggleSeat,
  onSelectBestAvailable,
  mode = 'attendee', // 'attendee' | 'builder'
  builderPaint = 'Reserved',
  onBuilderSeatClick,
  maxSelectable = 8,
}) => {
  const [zoom, setZoom] = useState(1);

  if (!seatLayout || !seatLayout.seats) return null;

  const { rows, cols, stageLabel, seats } = seatLayout;

  const getSeatEffectiveStatus = (seat) => {
    if (mode === 'attendee') {
      if (selectedSeatIds.includes(seat.id)) return 'Selected';
      if (heldSeatIds.includes(seat.id) && seat.status === 'Available') return 'Held';
    }
    return seat.status;
  };

  const handleSeatPress = (seat) => {
    if (mode === 'builder') {
      if (onBuilderSeatClick) onBuilderSeatClick(seat.id, builderPaint);
      return;
    }
    if (seat.status !== 'Available') return;
    if (
      !selectedSeatIds.includes(seat.id) &&
      selectedSeatIds.length >= maxSelectable
    ) {
      return;
    }
    if (onToggleSeat) onToggleSeat(seat);
  };

  const zoneColors = {
    VIP: 'border-l-4 border-l-badge-promoted',
    Premium: 'border-l-4 border-l-gradient-mid',
    Regular: 'border-l-4 border-l-primary',
  };

  return (
    <div className="space-y-3 select-none">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.8, +(z - 0.15).toFixed(2)))}
            className="w-8 h-8 rounded-full bg-surface-container-low dark:bg-slate-800 flex items-center justify-center text-on-surface dark:text-white"
            aria-label="Zoom out seat map"
          >
            <span className="material-symbols-outlined text-[16px]">remove</span>
          </button>
          <span className="font-label-badge text-label-badge text-text-muted px-1">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.15).toFixed(2)))}
            className="w-8 h-8 rounded-full bg-surface-container-low dark:bg-slate-800 flex items-center justify-center text-on-surface dark:text-white"
            aria-label="Zoom in seat map"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
          </button>
        </div>

        {mode === 'attendee' && onSelectBestAvailable && (
          <button
            type="button"
            onClick={onSelectBestAvailable}
            className="px-3 py-1.5 rounded-full bg-primary-fixed/60 dark:bg-slate-800 text-primary dark:text-gradient-end font-label-sm text-label-sm flex items-center gap-1 active:scale-95 transition"
          >
            <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
            <span>Best Available</span>
          </button>
        )}
      </div>

      {/* Scrollable Stage + Grid */}
      <div className="overflow-x-auto no-scrollbar rounded-2xl bg-surface-container-low/60 dark:bg-slate-800/50 p-4">
        <div
          className="mx-auto transition-transform origin-top-left min-w-[340px]"
          style={{ transform: `scale(${zoom})`, width: `${100 / Math.min(zoom, 1)}%` }}
        >
          {/* Stage Bar */}
          <div className="w-4/5 mx-auto mb-5 py-1.5 rounded-b-2xl bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-white text-center font-label-badge text-label-badge tracking-widest uppercase shadow-md">
            {stageLabel || 'STAGE'}
          </div>

          {/* Rows */}
          <div className="space-y-2">
            {rows.map((rowLabel) => {
              const rowSeats = seats.filter((s) => s.row === rowLabel);
              const rowZone = rowSeats[0]?.zone || 'Regular';
              const rowPrice = rowSeats[0]?.price || 0;
              return (
                <div key={rowLabel} className="flex items-center justify-center gap-1.5 sm:gap-2">
                  <div className="w-12 shrink-0 text-right pr-1">
                    <span className="font-label-badge text-label-badge text-on-surface dark:text-slate-300 block">
                      {rowLabel} • ₹{rowPrice}
                    </span>
                    <span className="text-[9px] text-text-muted uppercase">{rowZone}</span>
                  </div>

                  <div
                    className="grid gap-1 sm:gap-1.5"
                    style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                  >
                    {rowSeats.map((seat) => {
                      const effStatus = getSeatEffectiveStatus(seat);
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          onClick={() => handleSeatPress(seat)}
                          title={`${seat.id} • ${seat.zone} • ₹${seat.price} (${effStatus})`}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-label-badge text-label-badge flex items-center justify-center transition-all ${
                            STATUS_STYLES[effStatus] || STATUS_STYLES.Available
                          } ${seat.isAccessible && effStatus === 'Available' ? zoneColors[seat.zone] : ''}`}
                        >
                          {seat.isAccessible && effStatus === 'Available' ? (
                            <span className="material-symbols-outlined text-[13px] text-primary">
                              accessible
                            </span>
                          ) : (
                            seat.col
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1 font-label-badge text-label-badge text-text-muted">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-surface-container-lowest ring-1 ring-outline-variant inline-block" />
          Available
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-gradient-mid inline-block" />
          Selected
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-rating-gold/40 ring-1 ring-rating-gold inline-block" />
          Held
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-surface-container-highest inline-block" />
          Sold
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-primary-fixed inline-block" />
          Reserved
        </span>
        <span className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[13px] text-primary">accessible</span>
          Accessible
        </span>
      </div>
    </div>
  );
};

export default SeatMap;
