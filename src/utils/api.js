import axios from 'axios';

// API Keys - Store in .env in production
const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || '';
const GEODB_API_KEY = process.env.REACT_APP_GEODB_API_KEY || '';

const APIs = {
  weather: axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5',
  }),
  countries: axios.create({
    baseURL: 'https://restcountries.com/v3.1',
  }),
  geodb: axios.create({
    baseURL: 'https://wft-geo-db.p.rapidapi.com/v1/geo',
    ...(GEODB_API_KEY
      ? {
          headers: {
            'X-RapidAPI-Key': GEODB_API_KEY,
            'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
          },
        }
      : {}),
  }),
};

export const weatherAPI = {
  // Get current weather for a city
  getCurrentWeather: (cityName) =>
    APIs.weather.get('/weather', {
      params: {
        q: cityName,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    }),

  // Get weather forecast (5 days, 3-hour intervals)
  getForecast: (lat, lon) =>
    APIs.weather.get('/forecast', {
      params: {
        lat,
        lon,
        appid: WEATHER_API_KEY,
        units: 'metric',
      },
    }),
};

export const countriesAPI = {
  // Get country info by name
  getCountryByName: (name) =>
    APIs.countries.get(`/name/${name}`),

  // Get all countries
  getAllCountries: () =>
    APIs.countries.get('/all'),

  // Get countries by region
  getCountriesByRegion: (region) =>
    APIs.countries.get(`/region/${region}`),
};

export const geodbAPI = {
  // Search cities with autocomplete
  searchCities: (namePrefix) =>
    APIs.geodb.get('/cities', {
      params: {
        namePrefix,
        limit: 10,
        sort: '-population',
      },
    }),

  // Get city details
  getCityDetails: (cityId) =>
    APIs.geodb.get(`/cities/${cityId}`),

  // Get cities by country
  getCitiesByCountry: (countryId) =>
    APIs.geodb.get(`/countries/${countryId}/cities`, {
      params: {
        limit: 20,
        sort: '-population',
      },
    }),
};

// Helper to format API errors
export const getErrorMessage = (error) => {
  if (error.response?.status === 404) {
    return 'Location not found';
  }
  if (error.response?.status === 429) {
    return 'Too many requests. Please try again later.';
  }
  if (error.code === 'ECONNABORTED') {
    return 'Request timeout. Please try again.';
  }
  return error.message || 'An error occurred';
};
