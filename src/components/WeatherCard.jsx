import { Cloud, CloudRain, Sun, Wind, Droplets } from 'lucide-react';
import styles from './WeatherCard.module.css';

const weatherIcons = {
  '01d': <Sun size={32} />,
  '01n': <Sun size={32} />,
  '02d': <Cloud size={32} />,
  '02n': <Cloud size={32} />,
  '03d': <Cloud size={32} />,
  '03n': <Cloud size={32} />,
  '04d': <Cloud size={32} />,
  '04n': <Cloud size={32} />,
  '09d': <CloudRain size={32} />,
  '09n': <CloudRain size={32} />,
  '10d': <CloudRain size={32} />,
  '10n': <CloudRain size={32} />,
  '11d': <CloudRain size={32} />,
  '11n': <CloudRain size={32} />,
};

export const WeatherCard = ({ weather, city, country }) => {
  const unitLabel = '°C';
  const toDisplayTemp = (tempCelsius) => Math.round(tempCelsius);

  if (!weather) return null;

  const icon = weatherIcons[weather.weather[0].icon] || <Sun size={32} />;
  const temp = toDisplayTemp(weather.main.temp);
  const feelsLike = toDisplayTemp(weather.main.feels_like);
  const humidity = weather.main.humidity;
  const windSpeed = weather.wind.speed;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.location}>
            {city}, {country}
          </h3>
          <p className={styles.description}>{weather.weather[0].main}</p>
        </div>
        <div className={styles.iconContainer}>{icon}</div>
      </div>

      <div className={styles.temperature}>
        <div className={styles.temp}>
          {temp}
          {unitLabel}
        </div>
        <div className={styles.feelsLike}>
          Feels like {feelsLike}
          {unitLabel}
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.detailItem}>
          <Droplets size={18} />
          <div>
            <div className={styles.detailLabel}>Humidity</div>
            <div className={styles.detailValue}>{humidity}%</div>
          </div>
        </div>
        <div className={styles.detailItem}>
          <Wind size={18} />
          <div>
            <div className={styles.detailLabel}>Wind Speed</div>
            <div className={styles.detailValue}>{windSpeed} m/s</div>
          </div>
        </div>
      </div>
    </div>
  );
};
