import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { PlatformContext } from '../context/PlatformContext';

const HeroSlider = () => {
  const { selectedCity } = useContext(LocationContext);
  const { eventsList } = useContext(PlatformContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const published = eventsList.filter((e) => !e.status || e.status === 'Published');
  const cityEvents = published.filter(
    (e) => e.city.toLowerCase() === selectedCity.toLowerCase()
  );

  const sliderEvents = cityEvents.length > 0 ? cityEvents.slice(0, 4) : published.slice(0, 4);

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCity]);

  useEffect(() => {
    if (sliderEvents.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderEvents.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderEvents.length) % sliderEvents.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderEvents.length);
  };

  if (sliderEvents.length === 0) return null;

  const safeIndex = currentIndex % sliderEvents.length;
  const currentEvent = sliderEvents[safeIndex];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-lg shadow-surface-dark/10 group select-none">
      {/* Background Image with Scrim */}
      <div className="w-full h-72 sm:h-80 md:h-[360px] overflow-hidden bg-surface-dark">
        <img
          key={currentEvent.id}
          src={currentEvent.image}
          alt={currentEvent.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 animate-fade-in"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/60 to-transparent pointer-events-none" />

      {/* Hero Header Pills */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
        <span className="px-2.5 py-1 rounded-full bg-badge-promoted text-on-secondary font-label-badge text-label-badge tracking-wider uppercase shadow-sm">
          {currentEvent.category}
        </span>
        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-dark/70 backdrop-blur-md text-surface-bright font-label-sm text-label-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-end animate-pulse" />
          Fast Filling
        </span>
      </div>

      {/* Prev / Next Arrows */}
      {sliderEvents.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={handlePrev}
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-surface-dark/60 backdrop-blur-md hover:bg-gradient-mid text-white items-center justify-center opacity-0 group-hover:opacity-100 transition"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={handleNext}
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-surface-dark/60 backdrop-blur-md hover:bg-gradient-mid text-white items-center justify-center opacity-0 group-hover:opacity-100 transition"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
        </>
      )}

      {/* Hero Content */}
      <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 text-surface-bright flex flex-col gap-2 z-10">
        <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-white tracking-tight leading-snug drop-shadow-sm line-clamp-1">
          {currentEvent.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-surface-container-high/90 font-body-sm text-body-sm">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-gradient-end">
              calendar_month
            </span>
            <span>{currentEvent.date} • {currentEvent.time.replace(' Onwards', '')}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-gradient-end">
              location_on
            </span>
            <span className="truncate max-w-[180px] sm:max-w-none">
              {currentEvent.venue.split(',')[0]}
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between pt-1 gap-2">
          <div>
            <span className="font-label-badge text-label-badge uppercase tracking-wider text-surface-container-high/70 block">
              From
            </span>
            <p className="font-headline-sm text-headline-sm text-white font-bold">
              ₹{currentEvent.price.toLocaleString('en-IN')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(`/event/${currentEvent.id}`)}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end text-on-primary font-label-lg text-label-lg shadow-md shadow-gradient-mid/30 active:scale-95 transition-all flex items-center gap-1.5 min-h-[44px]"
          >
            <span>Book Tickets Now</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* Carousel Indicators */}
        {sliderEvents.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 pt-1">
            {sliderEvents.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  safeIndex === idx ? 'w-5 bg-gradient-end' : 'w-1.5 bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroSlider;
