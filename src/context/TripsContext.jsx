import React, { createContext, useState, useCallback, useEffect } from 'react';

export const TripsContext = createContext();

const toCountryString = (value, fallback = '') => {
  if (!value) return fallback;
  if (typeof value === 'string') return value;

  // Handle common RestCountries shapes:
  // - { name: { common, official, nativeName } }
  // - { common, official, nativeName }
  if (typeof value.name === 'string') return value.name;
  if (typeof value.common === 'string') return value.common;
  if (typeof value.official === 'string') return value.official;
  if (typeof value.name?.common === 'string') return value.name.common;
  if (typeof value.name?.official === 'string') return value.name.official;

  return fallback;
};

const normalizeTrip = (trip) => {
  if (!trip || typeof trip !== 'object') return trip;

  const fallback =
    (typeof trip.countryCode === 'string' && trip.countryCode) ||
    (typeof trip.countryData?.cca2 === 'string' && trip.countryData.cca2) ||
    '';

  const country = toCountryString(trip.country, toCountryString(trip.countryData, fallback));

  return {
    ...trip,
    country,
  };
};

export const TripsProvider = ({ children }) => {
  const [trips, setTrips] = useState(() => {
    const stored = localStorage.getItem('trips');
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeTrip) : [];
  });

  // In dev with hot reload, state can outlive code changes; sanitize once on mount.
  useEffect(() => {
    setTrips(prev => {
      if (!Array.isArray(prev)) return [];
      let changed = false;
      const normalized = prev.map(t => {
        const n = normalizeTrip(t);
        if (n !== t) changed = true;
        return n;
      });
      return changed ? normalized : prev;
    });
  }, []);

  // Save to localStorage whenever trips change
  useEffect(() => {
    localStorage.setItem('trips', JSON.stringify(trips));
  }, [trips]);

  const addTrip = useCallback((tripData) => {
    const newTrip = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...tripData,
    };
    setTrips(prev => [normalizeTrip(newTrip), ...prev]);
    return newTrip;
  }, []);

  const updateTrip = useCallback((id, updates) => {
    setTrips(prev =>
      prev.map(trip => (trip.id === id ? normalizeTrip({ ...trip, ...updates }) : trip))
    );
  }, []);

  const deleteTrip = useCallback((id) => {
    setTrips(prev => prev.filter(trip => trip.id !== id));
  }, []);

  const getTripById = useCallback((id) => {
    return trips.find(trip => trip.id === id);
  }, [trips]);

  const value = {
    trips,
    addTrip,
    updateTrip,
    deleteTrip,
    getTripById,
  };

  return (
    <TripsContext.Provider value={value}>{children}</TripsContext.Provider>
  );
};

export const useTrips = () => {
  const context = React.useContext(TripsContext);
  if (!context) {
    throw new Error('useTrips must be used within TripsProvider');
  }
  return context;
};
