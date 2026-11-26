import React, { useContext, useState } from 'react';
import { LocationContext } from '../context/LocationContext';
import { X, Search, MapPin } from 'lucide-react';
import { cities } from '../data/eventsData';

const LocationModal = () => {
  const {
    selectedCity,
    setSelectedCity,
    isLocationModalOpen,
    setIsLocationModalOpen,
  } = useContext(LocationContext);
  const [searchTerm, setSearchTerm] = useState('');

  if (!isLocationModalOpen && localStorage.getItem('eventsghuru_city')) {
    return null;
  }

  // Force location selection if nothing is saved in localStorage yet
  const canClose = !!localStorage.getItem('eventsghuru_city');

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    setIsLocationModalOpen(false);
  };

  const allCities = [...cities.main, ...cities.tamilnadu];
  const filteredCities = allCities.filter((city) =>
    city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const mainCityIcons = {
    Chennai: "🌇",
    Bengaluru: "🏢",
    Mumbai: "🏙️",
    Hyderabad: "🕌",
    Delhi: "🏛️"
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl overflow-hidden bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 animate-slide-up max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <MapPin className="text-brand-orange" />
              Select Your City
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Discover concerts, comedy shows, and workshops happening in your area
            </p>
          </div>
          {canClose && (
            <button
              onClick={() => setIsLocationModalOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto premium-scrollbar space-y-6 flex-1">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search for your city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange transition"
            />
          </div>

          {searchTerm === '' ? (
            <>
              {/* Popular Cities */}
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Popular Cities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {cities.main.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleSelectCity(city)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition group ${
                        selectedCity === city
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-orange font-semibold'
                          : 'border-slate-200 dark:border-slate-700 hover:border-brand-orange/50 dark:hover:border-brand-orange/30 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="text-3xl mb-2 group-hover:scale-110 transition duration-300">
                        {mainCityIcons[city] || "🌆"}
                      </span>
                      <span className="text-sm">{city}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tamil Nadu Cities */}
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Tamil Nadu Cities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {cities.tamilnadu.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleSelectCity(city)}
                      className={`py-3 px-4 text-left rounded-xl border text-sm transition flex items-center justify-between ${
                        selectedCity === city
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-orange font-semibold'
                          : 'border-slate-100 dark:border-slate-800 hover:border-brand-orange/50 dark:hover:border-brand-orange/30 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{city}</span>
                      <span className="text-xs text-slate-400">TN</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Search results */
            <div>
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                Search Results ({filteredCities.length})
              </h3>
              {filteredCities.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {filteredCities.map((city) => (
                    <button
                      key={city}
                      onClick={() => handleSelectCity(city)}
                      className={`py-3 px-4 text-left rounded-xl border text-sm transition flex items-center justify-between ${
                        selectedCity === city
                          ? 'border-brand-orange bg-brand-orange/5 text-brand-orange font-semibold'
                          : 'border-slate-100 dark:border-slate-800 hover:border-brand-orange/50 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{city}</span>
                      <span className="text-xs text-slate-400">
                        {cities.tamilnadu.includes(city) ? 'TN' : 'IND'}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400">
                  <p>No cities found matching "{searchTerm}"</p>
                  <p className="text-xs mt-1 text-slate-500">
                    Try searching for Chennai, Coimbatore, or Bengaluru
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
