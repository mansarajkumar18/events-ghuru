import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Ticket } from 'lucide-react';
import { events } from '../data/eventsData';

const HeroSlider = () => {
  const { selectedCity } = useContext(LocationContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // Filter events by selected city
  const cityEvents = events.filter(
    (e) => e.city.toLowerCase() === selectedCity.toLowerCase()
  );
  
  // Fallback to all promoted events if selected city has no events
  const sliderEvents = cityEvents.length > 0 ? cityEvents.slice(0, 4) : events.slice(0, 4);

  useEffect(() => {
    // Auto-advance slides every 5 seconds
    if (sliderEvents.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderEvents]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderEvents.length) % sliderEvents.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderEvents.length);
  };

  if (sliderEvents.length === 0) return null;

  const currentEvent = sliderEvents[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-slate-900 group select-none shadow-lg border border-slate-100 dark:border-slate-800">
      {/* Slider view container */}
      <div className="relative aspect-[16/9] md:aspect-[2.4/1] w-full">
        {/* Banner image with dark/colored gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/30 to-transparent z-10"></div>
        
        <img
          src={currentEvent.image}
          alt={currentEvent.title}
          className="w-full h-full object-cover animate-fade-in object-center"
          key={currentEvent.id}
        />

        {/* Content Container (Grabs details from the current slide) */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-4 sm:p-8 md:p-12 text-white animate-slide-right" key={`info-${currentEvent.id}`}>
          <div className="max-w-2xl space-y-2 sm:space-y-4">
            {/* Live in Concert / Genre pill */}
            <span className="inline-block bg-rose-600/90 text-white text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded shadow">
              {currentEvent.category}
            </span>

            {/* Event Title */}
            <h1 className="text-xl sm:text-3xl md:text-4xl font-extrabold font-display leading-tight line-clamp-1">
              {currentEvent.title}
            </h1>

            {/* Event Meta Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1">
                <Calendar size={14} className="text-brand-orange-light" />
                <span>{currentEvent.date} | {currentEvent.time}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin size={14} className="text-brand-orange-light shrink-0" />
                <span className="truncate max-w-[200px]">{currentEvent.venue.split(',')[0]}</span>
              </div>
            </div>

            {/* Booking action button */}
            <div className="pt-2">
              <button
                onClick={() => navigate(`/event/${currentEvent.id}`)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white brand-gradient hover:brand-gradient-hover hover:scale-[1.02] active:scale-[0.98] transition shadow-md shadow-brand-orange/20"
              >
                <Ticket size={16} />
                <span>Book Tickets Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {sliderEvents.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-950/50 hover:bg-brand-orange text-white opacity-0 group-hover:opacity-100 hover:scale-115 transition duration-300 border border-white/10"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-slate-950/50 hover:bg-brand-orange text-white opacity-0 group-hover:opacity-100 hover:scale-115 transition duration-300 border border-white/10"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 right-8 z-20 flex gap-2">
            {sliderEvents.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'bg-brand-orange w-6' : 'bg-white/40 hover:bg-white/60'
                }`}
              ></button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
