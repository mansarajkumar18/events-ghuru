import React, { useContext, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LocationContext } from '../context/LocationContext';
import { PlatformContext } from '../context/PlatformContext';
import { cities } from '../data/eventsData';
import EventCard from '../components/EventCard';

const EventsListing = () => {
  const { selectedCity, setSelectedCity } = useContext(LocationContext);
  const {
    eventsList,
    recentlyViewedIds,
    savedSearches,
    saveSearchQuery,
    removeSavedSearch,
  } = useContext(PlatformContext);
  const location = useLocation();
  const navigate = useNavigate();

  const getQueryParams = () => {
    const searchParams = new URLSearchParams(location.search);
    return {
      category: searchParams.get('category') || '',
      search: searchParams.get('search') || '',
      date: searchParams.get('date') || '',
    };
  };

  const params = getQueryParams();

  const [searchFilter, setSearchFilter] = useState(params.search);
  const [selectedCategories, setSelectedCategories] = useState(
    params.category ? [params.category] : []
  );
  const [dateFilter, setDateFilter] = useState(params.date || 'All');
  const [priceType, setPriceType] = useState('All'); // 'All' | 'Free' | 'Paid'
  const [sortBy, setSortBy] = useState('recommended'); // 'recommended' | 'price_asc' | 'price_desc' | 'rating'
  const [maxPrice, setMaxPrice] = useState(6000);
  const [cityFilter, setCityFilter] = useState(selectedCity);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const newParams = getQueryParams();
    setSearchFilter(newParams.search);
    setSelectedCategories(newParams.category ? [newParams.category] : []);
    setDateFilter(newParams.date || 'All');
  }, [location.search]);

  useEffect(() => {
    setCityFilter(selectedCity);
  }, [selectedCity]);

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleResetFilters = () => {
    setSearchFilter('');
    setSelectedCategories([]);
    setDateFilter('All');
    setPriceType('All');
    setSortBy('recommended');
    setMaxPrice(6000);
  };

  const publishedEvents = eventsList.filter(
    (e) => !e.status || e.status === 'Published'
  );
  const allCategories = [...new Set(publishedEvents.map((e) => e.category))];

  const filteredEvents = publishedEvents
    .filter((event) => {
      if (cityFilter && event.city.toLowerCase() !== cityFilter.toLowerCase()) {
        return false;
      }

      if (
        searchFilter &&
        !event.title.toLowerCase().includes(searchFilter.toLowerCase()) &&
        !event.venue.toLowerCase().includes(searchFilter.toLowerCase()) &&
        !event.category.toLowerCase().includes(searchFilter.toLowerCase()) &&
        !(event.organizer || '').toLowerCase().includes(searchFilter.toLowerCase())
      ) {
        return false;
      }

      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(event.category)
      ) {
        return false;
      }

      if (priceType === 'Free' && event.price > 0) return false;
      if (priceType === 'Paid' && event.price === 0) return false;
      if (event.price > maxPrice) return false;

      if (dateFilter === 'Today') {
        return event.date.includes('27 Jun') || event.date.includes('28 Jun');
      }
      if (dateFilter === 'Weekend') {
        return event.isWeekend;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'rating') return parseFloat(b.rating) - parseFloat(a.rating);
      return (b.promoted ? 1 : 0) - (a.promoted ? 1 : 0);
    });

  const recentlyViewedEvents = recentlyViewedIds
    .map((rid) => publishedEvents.find((e) => e.id === rid))
    .filter(Boolean);

  const activeFiltersCount =
    selectedCategories.length +
    (dateFilter !== 'All' ? 1 : 0) +
    (priceType !== 'All' ? 1 : 0) +
    (maxPrice < 6000 ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop py-space-lg select-none space-y-6">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between pb-5 border-b border-border-subtle dark:border-slate-800">
        <div>
          <h1 className="font-headline-lg-mobile sm:font-headline-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface dark:text-white font-extrabold tracking-tight">
            Discover Events in{' '}
            <span className="text-primary-container">{cityFilter}</span>
          </h1>
          <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 mt-0.5">
            Showing {filteredEvents.length} experience
            {filteredEvents.length === 1 ? '' : 's'} matching your preferences
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64 flex items-center gap-1.5">
            <div className="relative flex-1">
              <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
                search
              </span>
              <input
                type="text"
                placeholder="Search title, artist, venue..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest dark:bg-slate-900 rounded-full shadow-sm font-body-sm text-body-sm text-on-surface dark:text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gradient-mid/40 transition"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                saveSearchQuery({
                  search: searchFilter,
                  category: selectedCategories[0] || '',
                  city: cityFilter,
                })
              }
              title="Save this search"
              className="w-10 h-10 rounded-full bg-surface-container-lowest dark:bg-slate-900 shadow-sm flex items-center justify-center text-primary dark:text-gradient-end hover:bg-primary-fixed/40 transition shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]">bookmark_add</span>
            </button>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 sm:flex-initial shrink-0">
              <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end absolute left-3.5 top-1/2 -translate-y-1/2">
                location_on
              </span>
              <select
                value={cityFilter}
                onChange={(e) => {
                  setCityFilter(e.target.value);
                  setSelectedCity(e.target.value);
                }}
                className="w-full pl-9 pr-8 py-2.5 bg-surface-container-lowest dark:bg-slate-900 rounded-full shadow-sm font-label-sm text-label-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-gradient-mid/40 transition appearance-none"
              >
                <optgroup label="Main Cities">
                  {cities.main.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Tamil Nadu Cities">
                  {cities.tamilnadu.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </optgroup>
              </select>
              <span className="material-symbols-outlined text-[16px] text-text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                expand_more
              </span>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort events"
              className="px-3.5 py-2.5 bg-surface-container-lowest dark:bg-slate-900 rounded-full shadow-sm font-label-sm text-label-sm text-on-surface dark:text-white focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>

            <button
              type="button"
              onClick={() => setShowMobileFilters((prev) => !prev)}
              className="lg:hidden flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container-high dark:bg-slate-800 text-on-surface dark:text-white font-label-sm text-label-sm shadow-sm active:scale-95 transition"
            >
              <span className="material-symbols-outlined text-[16px] text-primary dark:text-gradient-end">
                tune
              </span>
              <span>
                Filters{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Saved Searches Chips */}
      {savedSearches.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="font-label-badge text-label-badge text-text-muted uppercase shrink-0">
            Saved Searches:
          </span>
          {savedSearches.map((sr) => (
            <div
              key={sr.id}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-slate-200 font-label-sm text-label-sm shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  if (sr.city) {
                    setCityFilter(sr.city);
                    setSelectedCity(sr.city);
                  }
                  setSearchFilter(sr.search || '');
                  setSelectedCategories(sr.category ? [sr.category] : []);
                }}
                className="hover:text-primary-container"
              >
                {sr.label}
              </button>
              <button
                type="button"
                onClick={() => removeSavedSearch(sr.id)}
                className="text-text-muted hover:text-error ml-0.5"
                aria-label="Remove saved search"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* FILTERS SIDEBAR */}
        <aside
          className={`${
            showMobileFilters ? 'block' : 'hidden'
          } lg:block lg:col-span-1 space-y-5 bg-surface-container-lowest dark:bg-slate-900 p-5 rounded-2xl shadow-sm h-fit`}
        >
          <div className="flex justify-between items-center pb-3 border-b border-border-subtle dark:border-slate-800">
            <h3 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-primary dark:text-gradient-end">
                tune
              </span>
              <span>Filters</span>
            </h3>
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-label-sm text-label-sm text-primary-container hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">refresh</span>
              <span>Reset</span>
            </button>
          </div>

          {/* Categories */}
          <div className="space-y-2.5">
            <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
              Categories
            </h4>
            <div className="space-y-2 max-h-52 overflow-y-auto no-scrollbar pr-1">
              {allCategories.map((category) => (
                <label
                  key={category}
                  className="flex items-center gap-2.5 font-body-sm text-body-sm text-on-surface dark:text-slate-300 hover:text-primary-container cursor-pointer transition"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                    className="w-4 h-4 rounded accent-gradient-mid"
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Free / Paid Toggle */}
          <div className="space-y-2.5 pt-4 border-t border-border-subtle dark:border-slate-800">
            <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
              Ticket Type
            </h4>
            <div className="flex gap-2">
              {['All', 'Free', 'Paid'].map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setPriceType(pt)}
                  className={`flex-1 py-1.5 rounded-full font-label-sm text-label-sm transition ${
                    priceType === pt
                      ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                      : 'bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-slate-300'
                  }`}
                >
                  {pt}
                </button>
              ))}
            </div>
          </div>

          {/* Date Preference */}
          <div className="space-y-2.5 pt-4 border-t border-border-subtle dark:border-slate-800">
            <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
              Date Preference
            </h4>
            <div className="flex flex-wrap gap-2">
              {['All', 'Today', 'Weekend'].map((dateOpt) => (
                <button
                  key={dateOpt}
                  type="button"
                  onClick={() => setDateFilter(dateOpt)}
                  className={`px-3.5 py-1.5 rounded-full font-label-sm text-label-sm transition ${
                    dateFilter === dateOpt
                      ? 'bg-gradient-to-r from-gradient-start to-gradient-end text-on-primary shadow-sm'
                      : 'bg-surface-container-low dark:bg-slate-800 text-on-surface dark:text-slate-300 hover:bg-surface-container-high'
                  }`}
                >
                  {dateOpt}
                </button>
              ))}
            </div>
          </div>

          {/* Max Budget */}
          <div className="space-y-2.5 pt-4 border-t border-border-subtle dark:border-slate-800">
            <div className="flex justify-between items-center">
              <h4 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider">
                Max Budget
              </h4>
              <span className="font-label-md text-label-md text-primary-container font-bold">
                ₹{maxPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="6000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
              className="w-full accent-gradient-mid"
            />
            <div className="flex justify-between font-label-badge text-label-badge text-text-muted">
              <span>Free</span>
              <span>₹6,000+</span>
            </div>
          </div>
        </aside>

        {/* EVENTS GRID */}
        <div className="lg:col-span-3 space-y-8">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm sm:gap-4 animate-fade-in">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} variant="compact" />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-surface-container-lowest dark:bg-slate-900 rounded-3xl p-8 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-[30px]">search_off</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold">
                No Events Found
              </h3>
              <p className="font-body-sm text-body-sm text-text-muted max-w-sm mx-auto">
                We couldn&apos;t find any events in {cityFilter} matching your filters. Try resetting filters or switching cities.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-full font-label-lg text-label-lg text-on-primary bg-gradient-to-r from-gradient-start via-gradient-mid to-gradient-end shadow-md active:scale-95 transition"
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Recently Viewed Strip */}
          {recentlyViewedEvents.length > 0 && (
            <section className="space-y-3 pt-4 border-t border-border-subtle dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface dark:text-white font-extrabold">
                  Recently Viewed
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/events')}
                  className="font-label-sm text-label-sm text-primary-container"
                >
                  Browse All
                </button>
              </div>
              <div className="flex gap-space-sm overflow-x-auto no-scrollbar pb-2">
                {recentlyViewedEvents.map((ev) => (
                  <EventCard key={ev.id} event={ev} variant="trending" />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventsListing;
