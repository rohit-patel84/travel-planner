import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  Edit,
  Trash2,
  ArrowLeft,
  Save,
  X,
  CloudRain,
  Thermometer,
} from 'lucide-react';
import { Button } from '../components/Button';
import { WeatherCard } from '../components/WeatherCard';
import { useTrips } from '../context/TripsContext';
import { useFetch } from '../hooks/useFetch';
import styles from './TripDetails.module.css';

export const TripDetailsPage = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { getTripById, updateTrip, deleteTrip } = useTrips();
  const trip = getTripById(tripId);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    startDate: trip?.startDate || '',
    endDate: trip?.endDate || '',
    notes: trip?.notes || '',
  });

  const weatherApiKey = process.env.REACT_APP_WEATHER_API_KEY;
  const weatherUrl =
    trip &&
    weatherApiKey &&
    trip.coordinates?.lat != null &&
    trip.coordinates?.lon != null
      ? `https://api.openweathermap.org/data/2.5/weather?lat=${trip.coordinates.lat}&lon=${trip.coordinates.lon}&appid=${weatherApiKey}&units=metric`
      : null;

  // Fetch updated weather
  const { data: weatherData } = useFetch(weatherUrl);
  const currentWeather = weatherData || trip?.weather;
  const unitLabel = '°C';
  const toDisplayTemp = (tempCelsius) => Math.round(tempCelsius);

  const handleSaveChanges = () => {
    updateTrip(tripId, editForm);
    setIsEditing(false);
  };

  const handleDeleteTrip = () => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      deleteTrip(tripId);
      navigate('/my-trips');
    }
  };

  if (!trip) {
    return (
      <div className={styles.notFound}>
        <h2>Trip not found</h2>
        <Button onClick={() => navigate('/')}>Go to Home</Button>
      </div>
    );
  }

  const startDate = new Date(trip.startDate);
  const endDate = new Date(trip.endDate);
  const duration = Math.ceil(
    (endDate - startDate) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <button
          className={styles.backBtn}
          onClick={() => navigate('/')}
          title="Go back"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className={styles.title}>{trip.city} Trip</h1>
        <div className={styles.actions}>
          {!isEditing && (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit size={18} />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleDeleteTrip}
              >
                <Trash2 size={18} />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      <div className={styles.content}>
        {/* Weather Card */}
        <section className={styles.weatherSection}>
          <WeatherCard
            weather={weatherData || trip.weather}
            city={trip.city}
            country={trip.country}
          />
        </section>

        {/* Trip Info */}
        <section className={styles.tripInfo}>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <Calendar className={styles.infoIcon} />
              <div>
                <p className={styles.infoLabel}>Duration</p>
                <p className={styles.infoValue}>{duration} days</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <MapPin className={styles.infoIcon} />
              <div>
                <p className={styles.infoLabel}>Location</p>
                <p className={styles.infoValue}>{trip.country}</p>
              </div>
            </div>

            {currentWeather?.main?.temp != null && (
              <div className={styles.infoCard}>
                <Thermometer className={styles.infoIcon} />
                <div>
                  <p className={styles.infoLabel}>Temperature</p>
                  <p className={styles.infoValue}>
                    {toDisplayTemp(currentWeather.main.temp)}
                    {unitLabel}
                  </p>
                </div>
              </div>
            )}

            {currentWeather?.weather && (
              <div className={styles.infoCard}>
                <CloudRain className={styles.infoIcon} />
                <div>
                  <p className={styles.infoLabel}>Condition</p>
                  <p className={styles.infoValue}>
                    {currentWeather.weather[0].main}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Dates */}
        <section className={styles.datesSection}>
          <h2>Trip Dates</h2>
          <div className={styles.dateGrid}>
            <div className={styles.dateCard}>
              <label>Start Date</label>
              {isEditing ? (
                <input
                  type="date"
                  value={editForm.startDate}
                  onChange={e =>
                    setEditForm({ ...editForm, startDate: e.target.value })
                  }
                  className={styles.dateInput}
                />
              ) : (
                <p>{startDate.toLocaleDateString()}</p>
              )}
            </div>

            <div className={styles.dateCard}>
              <label>End Date</label>
              {isEditing ? (
                <input
                  type="date"
                  value={editForm.endDate}
                  onChange={e =>
                    setEditForm({ ...editForm, endDate: e.target.value })
                  }
                  className={styles.dateInput}
                />
              ) : (
                <p>{endDate.toLocaleDateString()}</p>
              )}
            </div>
          </div>
        </section>

        {/* Notes */}
        <section className={styles.notesSection}>
          <h2>Trip Notes</h2>
          {isEditing ? (
            <textarea
              value={editForm.notes}
              onChange={e =>
                setEditForm({ ...editForm, notes: e.target.value })
              }
              placeholder="Add notes about your trip..."
              className={styles.textarea}
              rows="6"
            />
          ) : (
            <p className={editForm.notes ? styles.notesText : styles.emptyNotes}>
              {editForm.notes || 'No notes added yet'}
            </p>
          )}
        </section>

        {/* Edit Actions */}
        {isEditing && (
          <section className={styles.editActions}>
            <Button
              variant="primary"
              onClick={handleSaveChanges}
            >
              <Save size={18} />
              Save Changes
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setIsEditing(false);
                setEditForm({
                  startDate: trip.startDate,
                  endDate: trip.endDate,
                  notes: trip.notes,
                });
              }}
            >
              <X size={18} />
              Cancel
            </Button>
          </section>
        )}
      </div>
    </div>
  );
};
