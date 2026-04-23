import { useNavigate } from 'react-router-dom';
import { Trash2, Calendar, MapPin, Search, Filter } from 'lucide-react';
import { Button } from '../components/Button';
import { useTrips } from '../context/TripsContext';
import styles from './MyTrips.module.css';
import { useState } from 'react';

export const MyTripsPage = () => {
  const navigate = useNavigate();
  const { trips, deleteTrip } = useTrips();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const filteredTrips = trips
    .filter(trip =>
      trip.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.country.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'recent') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === 'alphabetical') {
        return a.city.localeCompare(b.city);
      }
      if (sortBy === 'upcoming') {
        return new Date(a.startDate) - new Date(b.startDate);
      }
      return 0;
    });

  const handleDeleteTrip = (id) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(id);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Trips</h1>
          <p className={styles.subtitle}>
            {trips.length} trip{trips.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        <Button onClick={() => navigate('/')} variant="primary">
          Plan New Trip
        </Button>
      </div>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <Search size={20} />
          <input
            type="text"
            placeholder="Search trips..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.sortBox}>
          <Filter size={20} />
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className={styles.sortSelect}
          >
            <option value="recent">Most Recent</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="upcoming">Upcoming First</option>
          </select>
        </div>
      </div>

      {/* Trips List */}
      {filteredTrips.length > 0 ? (
        <div className={styles.tripsList}>
          {filteredTrips.map(trip => {
            const startDate = new Date(trip.startDate);
            const endDate = new Date(trip.endDate);
            const duration = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
            const isUpcoming = new Date() < startDate;

            return (
              <div
                key={trip.id}
                className={`${styles.tripCard} ${isUpcoming ? styles.upcoming : styles.past}`}
              >
                <div className={styles.cardContent}>
                  <div className={styles.cardHeader}>
                    <div>
                      <h3 className={styles.cardTitle}>{trip.city}</h3>
                      <p className={styles.cardCountry}>{trip.country}</p>
                    </div>
                    {isUpcoming && (
                      <span className={styles.badge}>Upcoming</span>
                    )}
                  </div>

                  <div className={styles.cardDetails}>
                    <div className={styles.detail}>
                      <Calendar size={16} />
                      <span>
                        {startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}
                      </span>
                    </div>
                    <div className={styles.detail}>
                      <MapPin size={16} />
                      <span>{duration} days</span>
                    </div>
                  </div>

                  {trip.weather?.main?.temp && (
                    <div className={styles.weather}>
                      🌡️ {Math.round(trip.weather.main.temp)}°C -{' '}
                      {trip.weather.weather[0].main}
                    </div>
                  )}
                </div>

                <div className={styles.cardActions}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(`/trip/${trip.id}`)}
                  >
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteTrip(trip.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>✈️</div>
          <h2>No trips found</h2>
          <p>
            {searchQuery
              ? 'No trips match your search. Try adjusting your filters.'
              : 'Start planning your adventure by creating a new trip!'}
          </p>
          {!searchQuery && (
            <Button onClick={() => navigate('/')} variant="primary">
              Create New Trip
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
