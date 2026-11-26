import React, { createContext, useState, useEffect } from 'react';
import { events } from '../data/eventsData';

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [selectedCity, setSelectedCity] = useState(() => {
    const saved = localStorage.getItem('eventsghuru_city');
    return saved || 'Chennai';
  });
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('eventsghuru_city', selectedCity);
  }, [selectedCity]);

  // Compute categories dynamically based on the current city's available events
  const getCategoriesForCity = (city) => {
    const cityEvents = events.filter(
      (event) => event.city.toLowerCase() === city.toLowerCase()
    );
    const uniqueCategories = [...new Set(cityEvents.map((event) => event.category))];
    return ['Home', ...uniqueCategories];
  };

  const currentCategories = getCategoriesForCity(selectedCity);

  return (
    <LocationContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
        isLocationModalOpen,
        setIsLocationModalOpen,
        currentCategories,
        getCategoriesForCity,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
};
