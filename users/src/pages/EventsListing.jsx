import React, { useContext, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { events, cities } from '../data/eventsData';
import EventCard from '../components/EventCard';
import { Search, MapPin, Calendar, SlidersHorizontal, RefreshCw, IndianRupee } from 'lucide-react';

const EventsListing = () => {
  const { selectedCity, setSelectedCity } = useContext(LocationContext);
  const location = useLocation();

  // Parsing URL query parameters
  const getQueryParams = () => {
    const searchParams = new URLSearchParams(location.search);
    return {
      category: searchParams.get('category') || '',
      search: searchParams.get('search') || '',
      date: searchParams.get('date') || ''
    };
  };

  const params = getQueryParams();

  // State filters
  const [searchFilter, setSearchFilter] = useState(params.search);
  const [selectedCategories, setSelectedCategories] = useState(
    params.category ? [params.category] : []
  );
  const [dateFilter, setDateFilter] = useState(params.date || 'All'); // 'All' | 'Today' | 'Weekend'
  const [maxPrice, setMaxPrice] = useState(6000);
  const [cityFilter, setCityFilter] = useState(selectedCity);

  // Sync state if URL changes
  useEffect(() => {
    const newParams = getQueryParams();
    setSearchFilter(newParams.search);
    setSelectedCategories(newParams.category ? [newParams.category] : []);
    setDateFilter(newParams.date || 'All');
  }, [location.search]);

  // Sync city filter when location context updates
  useEffect(() => {
    setCityFilter(selectedCity);
  }, [selectedCity]);

  // Toggle category checkbox
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchFilter('');
    setSelectedCategories([]);
    setDateFilter('All');
    setMaxPrice(6000);
  };

  // Dynamic available categories list based on selected city (or all cities)
  const allCategories = [...new Set(events.map((e) => e.category))];

  // Filtering Logic
  const filteredEvents = events.filter((event) => {
    // 1. City Filter
    if (cityFilter && event.city.toLowerCase() !== cityFilter.toLowerCase()) {
      return false;
    }

    // 2. Search Query Filter
    if (
      searchFilter &&
      !event.title.toLowerCase().includes(searchFilter.toLowerCase()) &&
      !event.venue.toLowerCase().includes(searchFilter.toLowerCase())
    ) {
      return false;
    }

    // 3. Category Multi-select Filter
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(event.category)
    ) {
      return false;
    }

    // 4. Price Filter
    if (event.price > maxPrice) {
      return false;
    }

    // 5. Date Filter (simulating simple mock classifications)
    if (dateFilter === 'Today') {
      // Simulate today's events: events with date containing "27 Jun" or "28 Jun"
      return event.date.includes('27 Jun') || event.date.includes('28 Jun');
    }
    if (dateFilter === 'Weekend') {
      return event.isWeekend;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 select-none">
      
      {/* Search and City Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-black font-display text-slate-800 dark:text-slate-100">
            Discover Events in <span className="text-brand-orange">{cityFilter}</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Showing {filteredEvents.length} events matching your preferences</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Quick Search */}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search title, artist..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-brand-orange focus:border-brand-orange transition"
            />
          </div>

          {/* Quick City Dropdown Override */}
          <div className="relative shrink-0">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-orange" size={16} />
            <select
              value={cityFilter}
              onChange={(e) => {
                setCityFilter(e.target.value);
                setSelectedCity(e.target.value); // Syncs globally
              }}
              className="pl-9 pr-8 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-750 dark:text-slate-350 focus:outline-none focus:ring-1 focus:ring-brand-orange focus:border-brand-orange transition appearance-none"
            >
              <optgroup label="Main Cities">
                {cities.main.map((c) => <option key={c} value={c}>{c}</option>)}
              </optgroup>
              <optgroup label="Tamil Nadu Cities">
                {cities.tamilnadu.map((c) => <option key={c} value={c}>{c}</option>)}
              </optgroup>
            </select>
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-450">▼</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* SIDEBAR FILTERS PANEL (Desktop display) */}
        <div className="lg:col-span-1 space-y-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 p-5 rounded-2xl shadow-sm h-fit">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-850 dark:text-slate-100 flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-brand-orange" />
              Filters
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-semibold text-brand-orange hover:text-brand-red flex items-center gap-1 transition"
            >
              <RefreshCw size={10} /> Reset
            </button>
          </div>

          {/* Categories Multi-Select */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Categories</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto premium-scrollbar pr-1">
              {allCategories.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-350 hover:text-slate-800 dark:hover:text-white cursor-pointer transition"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="w-4 h-4 rounded text-brand-orange border-slate-300 focus:ring-brand-orange/40"
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Date Quick Filters */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-805">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Date Preference</h4>
            <div className="flex flex-wrap gap-2">
              {['All', 'Today', 'Weekend'].map((dateOpt) => (
                <button
                  key={dateOpt}
                  onClick={() => setDateFilter(dateOpt)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
                    dateFilter === dateOpt
                      ? 'border-brand-orange bg-brand-orange/5 text-brand-orange'
                      : 'border-slate-150 dark:border-slate-750 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                  }`}
                >
                  {dateOpt}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-805">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Max Budget</h4>
              <span className="text-xs font-bold text-brand-orange">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="100"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-brand-orange"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
              <span>₹100</span>
              <span>₹6,000+</span>
            </div>
          </div>
        </div>

        {/* EVENTS LIST GRID */}
        <div className="lg:col-span-3">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fade-in">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-3xl p-8 space-y-4">
              <span className="text-5xl">🔍</span>
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200">No Events Found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                We couldn't find any events in {cityFilter} matching your filters. Try resetting the filters or modifying selection.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white brand-gradient hover:brand-gradient-hover transition"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default EventsListing;
