import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Heart } from 'lucide-react';

const EventCard = ({ event }) => {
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

  // Helper to extract day and month abbreviation for the card date strip
  const formatCardDate = (dateStr) => {
    // If date is like "24 Aug, 2026", convert it to "Sun, 24 Aug" or just display date prefix
    const parts = dateStr.split(',');
    return parts[0]; // e.g. "24 Aug" or "Sun, 28 Jun"
  };

  return (
    <Link
      to={`/event/${event.id}`}
      className="group flex flex-col bg-white dark:bg-slate-900 rounded-xl overflow-hidden premium-card-shadow hover-glow transition-all duration-350 select-none border border-slate-100 dark:border-slate-850"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {/* Promoted Tag */}
        {event.promoted && (
          <span className="absolute top-3 left-3 z-10 bg-rose-600 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded shadow">
            PROMOTED
          </span>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 shadow-md transition-all active:scale-90"
        >
          <Heart
            size={16}
            className={`transition duration-300 ${
              isWishlisted
                ? 'fill-rose-500 text-rose-500 scale-110'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          />
        </button>

        {/* Event Banner Image */}
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />

        {/* Date Strip at Bottom of Image (matching image 3 style) */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/90 text-white px-3 py-1.5 text-xs font-semibold font-mono flex items-center justify-between border-t border-white/10">
          <span>{formatCardDate(event.date)}</span>
          <span className="text-[10px] uppercase text-brand-orange-light">{event.category}</span>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category Tag */}
          <span className="text-[10px] font-bold text-brand-orange uppercase tracking-wider">
            {event.category}
          </span>
          {/* Title */}
          <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 mt-1 line-clamp-2 leading-snug group-hover:text-brand-orange transition duration-200">
            {event.title}
          </h3>
          {/* Venue */}
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 truncate">
            {event.venue.split(',')[0]}
          </p>
        </div>

        {/* Price & Rating Row */}
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm font-extrabold text-slate-850 dark:text-slate-200">
            ₹{event.price.toLocaleString('en-IN')}{' '}
            <span className="text-[10px] font-normal text-slate-400 dark:text-slate-500">onwards</span>
          </span>
          <div className="flex items-center gap-1 bg-amber-50 dark:bg-amber-950/20 px-1.5 py-0.5 rounded text-[10px] font-bold text-amber-600 dark:text-amber-400">
            ★ {event.rating}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
