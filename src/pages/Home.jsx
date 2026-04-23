import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, TrendingUp } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { WeatherCard } from '../components/WeatherCard';
import { useFetch } from '../hooks/useFetch';
import { useDebounce } from '../hooks/useDebounce';
import { useTrips } from '../context/TripsContext';
import { weatherAPI, countriesAPI } from '../utils/api';
import styles from './Home.module.css';

const MIN_CITY_SEARCH_LENGTH = 3;

const getCountryDisplayName = (countryData, fallback = '') => {
  if (!countryData) return fallback;

  if (typeof countryData === 'string') {
    return countryData;
  }

  if (typeof countryData.name === 'string') {
    return countryData.name;
  }

  return countryData.name?.common || countryData.altSpellings?.[0] || fallback;
};

export const HomePage = () => {
  const navigate = useNavigate();
  const { trips, addTrip } = useTrips();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [weatherData, setWeatherData] = useState(null);
  const [countryData, setCountryData] = useState(null);
  const [, setIsLoadingWeather] = useState(false);
  const debouncedSearch = useDebounce(searchQuery.trim(), 500);
  const shouldFetchCities = debouncedSearch.length >= MIN_CITY_SEARCH_LENGTH;
  const geodbApiKey = process.env.REACT_APP_GEODB_API_KEY;
  const canFetchCities = shouldFetchCities && !!geodbApiKey;
  const countryName = getCountryDisplayName(countryData, selectedCity?.countryCode);

  // Fetch city suggestions
  const {
    data: citiesList,
    loading: isLoadingSuggestions,
    error: citySearchError,
  } = useFetch(
    canFetchCities
      ? `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${debouncedSearch}&limit=10&sort=-population`
      : null,
    {
      headers: {
        ...(geodbApiKey ? { 'X-RapidAPI-Key': geodbApiKey } : {}),
        'X-RapidAPI-Host': 'wft-geo-db.p.rapidapi.com',
      },
    }
  );

  // Update city suggestions when data loads
  useEffect(() => {
    if (citiesList?.data) {
      setCitySuggestions(citiesList.data);
      return;
    }

    if (!canFetchCities) {
      setCitySuggestions([]);
    }
  }, [citiesList, canFetchCities]);

  useEffect(() => {
    if (searchQuery.trim().length < MIN_CITY_SEARCH_LENGTH) {
      setCitySuggestions([]);
    }
  }, [searchQuery]);

  const handleCitySelect = async (city) => {
    setSelectedCity(city);
    setSearchQuery(city.name);
    setIsLoadingWeather(true);
    setCitySuggestions([]);

    try {
      // Get weather data
      const weatherRes = await weatherAPI.getCurrentWeather(city.name);
      setWeatherData(weatherRes.data);

      // Get country data
      const countryRes = await countriesAPI.getCountryByName(
        city.countryCode
      );
      if (countryRes.data && countryRes.data[0]) {
        setCountryData(countryRes.data[0]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoadingWeather(false);
    }
  };

  const handleCreateTrip = () => {
    if (!selectedCity || !weatherData) return;

    const newTrip = addTrip({
      city: selectedCity.name,
      country: countryName,
      coordinates: {
        lat: weatherData.coord.lat,
        lon: weatherData.coord.lon,
      },
      weather: weatherData,
      countryData: countryData,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
      notes: '',
    });

    navigate(`/trip/${newTrip.id}`);
  };

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Plan Your Perfect Trip</h1>
          <p className={styles.heroSubtitle}>
            Discover destinations, check weather, and save your travel plans
          </p>

          {/* Search Bar */}
          <div className={styles.searchBox}>
            <Input
              placeholder="   Search cities (e.g., Paris, Tokyo, New York)"
              value={searchQuery}
              onChange={setSearchQuery}
              onSuggestionSelect={handleCitySelect}
              suggestions={citySuggestions.map(city => ({
                name: `${city.name}, ${city.countryCode}`,
                ...city,
              }))}
              icon={Search}
              isLoading={isLoadingSuggestions}
            />
            {searchQuery.trim().length > 0 &&
              searchQuery.trim().length < MIN_CITY_SEARCH_LENGTH && (
                <p className={styles.helperText}>
                  Type at least {MIN_CITY_SEARCH_LENGTH} characters to search cities.
                </p>
              )}
            {shouldFetchCities && !geodbApiKey && (
              <p className={styles.searchError}>
                City search is disabled: missing `REACT_APP_GEODB_API_KEY` in your environment.
              </p>
            )}
            {citySearchError && (
              <p className={styles.searchError}>
                {citySearchError}
              </p>
            )}
          </div>
        </div>

        {/* Weather Card */}
        {weatherData && (
          <div className={styles.weatherSection}>
            <WeatherCard
              weather={weatherData}
              city={selectedCity?.name}
              country={countryName}
            />

            {countryData && (
              <div className={styles.countryInfo}>
                <h3>About {countryName}</h3>
                <p>Capital: {countryData.capital?.[0] || 'N/A'}</p>
                <p>Region: {countryData.region}</p>
                <p>Population: {(countryData.population / 1000000).toFixed(1)}M</p>
                {countryData.languages && (
                  <p>
                    Languages:{' '}
                    {Object.values(countryData.languages).join(', ')}
                  </p>
                )}
              </div>
            )}

            <Button
              onClick={handleCreateTrip}
              variant="primary"
              size="lg"
              style={{ marginTop: '20px', width: '100%' }}
            >
              <Calendar size={20} />
              Create Trip
            </Button>
          </div>
        )}
      </section>

      {/* Recent Trips */}
      {trips.length > 0 && (
        <section className={styles.recentTrips}>
          <div className={styles.sectionHeader}>
            <h2>
              <TrendingUp size={24} />
              Your Recent Trips
            </h2>
          </div>

          <div className={styles.tripsList}>
            {trips.slice(0, 6).map(trip => (
              <div
                key={trip.id}
                className={styles.tripCard}
                onClick={() => navigate(`/trip/${trip.id}`)}
              >
                <div className={styles.tripCardHeader}>
                  <h3>{trip.city}</h3>
                  <span className={styles.flag}>🌍</span>
                </div>
                <p className={styles.tripCountry}>{trip.country}</p>
                <div className={styles.tripDates}>
                  <Calendar size={16} />
                  <span>
                    {new Date(trip.startDate).toLocaleDateString()} -{' '}
                    {new Date(trip.endDate).toLocaleDateString()}
                  </span>
                </div>
                <p className={styles.tripTemp}>
                  🌡️ {trip.weather?.main?.temp}°C
                </p>
              </div>
            ))}
          </div>

          {trips.length > 6 && (
            <Button
              onClick={() => navigate('/my-trips')}
              variant="secondary"
              style={{ margin: '0 auto', display: 'block', marginTop: '24px' }}
            >
              View All Trips
            </Button>
          )}
        </section>
      )}

      {/* Empty State */}
      {trips.length === 0 && !selectedCity && (
        <section className={styles.emptyState}>
          <div className={styles.emptyIcon}>🗺️</div>
          <h2>No trips yet</h2>
          <p>Search for a city above to create your first trip!</p>
        </section>
      )}
    </div>
  );
};
