import React, { useContext, useState } from 'react';
import { LocationContext } from '../context/LocationContext';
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
    Chennai: 'location_city',
    Bengaluru: 'domain',
    Mumbai: 'apartment',
    Hyderabad: 'mosque',
    Delhi: 'account_balance',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-dark/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl overflow-hidden bg-surface-container-lowest dark:bg-slate-900 rounded-3xl shadow-2xl animate-slide-up max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 bg-surface-container-low dark:bg-slate-800">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface dark:text-white font-extrabold flex items-center gap-2">
              <span className="material-symbols-outlined text-[22px] text-primary dark:text-gradient-end">
                location_on
              </span>
              <span>Select Your City</span>
            </h2>
            <p className="font-body-sm text-body-sm text-text-muted dark:text-slate-400 mt-0.5">
              Discover concerts, comedy shows, and workshops happening near you
            </p>
          </div>
          {canClose && (
            <button
              type="button"
              onClick={() => setIsLocationModalOpen(false)}
              className="w-9 h-9 rounded-full hover:bg-surface-container-high dark:hover:bg-slate-700 flex items-center justify-center text-on-surface-variant dark:text-slate-300 transition"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto no-scrollbar space-y-6 flex-1">
          <div className="relative">
            <span className="material-symbols-outlined text-[18px] text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2">
              search
            </span>
            <input
              type="text"
              placeholder="Search for your city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-surface-container-low dark:bg-slate-800 rounded-full font-body-md text-body-md text-on-surface dark:text-white placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-gradient-mid/40 transition"
            />
          </div>

          {searchTerm === '' ? (
            <>
              <div>
                <h3 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider mb-3">
                  Popular Cities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {cities.main.map((city) => {
                    const active = selectedCity === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => handleSelectCity(city)}
                        className={`flex flex-col items-center justify-center p-4 rounded-2xl text-center transition group active:scale-95 ${
                          active
                            ? 'bg-primary-fixed/50 dark:bg-slate-800 text-primary dark:text-gradient-end ring-2 ring-gradient-mid font-bold'
                            : 'bg-surface-container-low/70 dark:bg-slate-800/60 hover:bg-surface-container-high text-on-surface dark:text-slate-200'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[26px] mb-1.5 group-hover:scale-110 transition-transform">
                          {mainCityIcons[city] || 'location_city'}
                        </span>
                        <span className="font-label-md text-label-md">{city}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider mb-3">
                  Tamil Nadu Cities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {cities.tamilnadu.map((city) => {
                    const active = selectedCity === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => handleSelectCity(city)}
                        className={`py-3 px-4 text-left rounded-xl font-label-md text-label-md transition flex items-center justify-between active:scale-95 ${
                          active
                            ? 'bg-primary-fixed/50 dark:bg-slate-800 text-primary dark:text-gradient-end ring-1 ring-gradient-mid font-bold'
                            : 'bg-surface-container-low/70 dark:bg-slate-800/60 hover:bg-surface-container-high text-on-surface dark:text-slate-200'
                        }`}
                      >
                        <span>{city}</span>
                        <span className="font-label-badge text-label-badge text-text-muted">
                          TN
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div>
              <h3 className="font-label-badge text-label-badge text-text-muted uppercase tracking-wider mb-3">
                Search Results ({filteredCities.length})
              </h3>
              {filteredCities.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {filteredCities.map((city) => {
                    const active = selectedCity === city;
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => handleSelectCity(city)}
                        className={`py-3 px-4 text-left rounded-xl font-label-md text-label-md transition flex items-center justify-between ${
                          active
                            ? 'bg-primary-fixed/50 dark:bg-slate-800 text-primary dark:text-gradient-end ring-1 ring-gradient-mid font-bold'
                            : 'bg-surface-container-low/70 dark:bg-slate-800/60 hover:bg-surface-container-high text-on-surface dark:text-slate-200'
                        }`}
                      >
                        <span>{city}</span>
                        <span className="font-label-badge text-label-badge text-text-muted">
                          {cities.tamilnadu.includes(city) ? 'TN' : 'IND'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-10 text-text-muted">
                  <p className="font-body-md text-body-md">
                    No cities found matching &ldquo;{searchTerm}&rdquo;
                  </p>
                  <p className="font-body-sm text-body-sm mt-1">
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
