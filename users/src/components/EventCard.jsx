import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const EventCard = ({ event, variant = 'compact' }) => {
  const { wishlist, toggleWishlist, openAuthModal, user } = useContext(AuthContext);
  const isWishlisted = wishlist.includes(event.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      openAuthModal('login');
      return;
    }
    toggleWishlist(event.id);
  };

  const shortDate = event.date.split(',')[0];
  const shortTime = event.time.replace(' Onwards', '').split(' - ')[0];
  const shortVenue = event.venue.split(',')[0];

  if (variant === 'trending') {
    return (
      <Link
        to={`/event/${event.id}`}
        className="w-64 shrink-0 rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-md overflow-hidden flex flex-col group transition-transform duration-200 active:scale-[0.98]"
      >
        <div className="relative w-full h-40 overflow-hidden bg-surface-dark">
          <img
            src={event.image}
            alt={event.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/90 via-transparent to-transparent" />

          {event.promoted && (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-badge-promoted text-on-secondary font-label-badge text-label-badge uppercase tracking-wider font-extrabold shadow-sm">
              PROMOTED
            </span>
          )}

          <button
            type="button"
            aria-label={isWishlisted ? 'Remove from saved' : 'Save event'}
            onClick={handleWishlistClick}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-dark/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform"
          >
            <span
              className={`material-symbols-outlined text-[18px] transition-colors ${
                isWishlisted ? 'text-badge-promoted font-variation-fill' : 'text-white'
              }`}
            >
              favorite
            </span>
          </button>

          <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-white font-label-sm text-label-sm gap-1">
            <span className="px-2 py-0.5 rounded bg-surface-dark/60 backdrop-blur-sm truncate">
              {shortDate} • {shortTime}
            </span>
            <span className="px-2 py-0.5 rounded bg-primary/80 backdrop-blur-sm text-[10px] uppercase font-bold tracking-wider shrink-0">
              {event.category.split(' ')[0]}
            </span>
          </div>
        </div>

        <div className="p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold leading-snug line-clamp-1 group-hover:text-primary-container transition-colors">
              {event.title}
            </h3>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 flex items-center gap-1 mt-0.5 line-clamp-1">
              <span className="material-symbols-outlined text-[14px] shrink-0">location_on</span>
              <span className="truncate">{shortVenue}</span>
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 mt-2 bg-surface-container-low/50 dark:bg-slate-800/70 p-2 rounded-xl">
            <div>
              <span className="font-label-badge text-label-badge text-text-muted dark:text-slate-400 uppercase block">
                From
              </span>
              <p className="font-label-lg text-label-lg text-on-surface dark:text-white font-extrabold">
                ₹{event.price.toLocaleString('en-IN')}{' '}
                <span className="text-body-sm text-text-muted font-normal">onwards</span>
              </p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-rating-gold/15 text-rating-gold font-label-sm text-label-sm font-bold">
              <span className="material-symbols-outlined text-[14px] font-variation-fill">
                star
              </span>
              <span>{event.rating}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/event/${event.id}`}
      className="rounded-2xl bg-surface-container-lowest dark:bg-slate-900 shadow-sm hover:shadow-md overflow-hidden flex flex-col group active:scale-[0.98] transition-all"
    >
      <div className="relative w-full h-32 sm:h-40 overflow-hidden bg-surface-dark">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/80 via-transparent to-transparent" />

        {event.promoted && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-badge-promoted text-on-secondary font-label-badge text-label-badge uppercase font-extrabold">
            Hot
          </span>
        )}

        <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-surface-dark/70 text-surface-bright font-label-badge text-label-badge truncate max-w-[85%]">
          {shortDate} • {shortTime}
        </span>

        <button
          type="button"
          aria-label={isWishlisted ? 'Remove from saved' : 'Save event'}
          onClick={handleWishlistClick}
          className="absolute top-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-dark/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform"
        >
          <span
            className={`material-symbols-outlined text-[16px] transition-colors ${
              isWishlisted ? 'text-badge-promoted font-variation-fill' : 'text-white'
            }`}
          >
            favorite
          </span>
        </button>
      </div>

      <div className="p-3 flex flex-col justify-between flex-1 gap-1">
        <div>
          <span className="font-label-badge text-label-badge text-primary dark:text-gradient-end uppercase font-bold">
            {event.category}
          </span>
          <h4 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold line-clamp-1 mt-0.5 group-hover:text-primary-container transition-colors">
            {event.title}
          </h4>
          <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 line-clamp-1">
            {shortVenue}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="font-label-sm text-label-sm text-on-surface dark:text-white font-extrabold">
            ₹{event.price.toLocaleString('en-IN')}{' '}
            <span className="font-normal text-text-muted text-[10px]">onwards</span>
          </span>
          <div className="flex items-center gap-0.5 text-rating-gold font-label-badge text-label-badge font-bold">
            <span className="material-symbols-outlined text-[12px] font-variation-fill">
              star
            </span>
            <span>{event.rating}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
