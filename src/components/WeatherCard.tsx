import React from 'react';
import { Card, Button, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useGeocoding } from '../hooks/useGeocoding';
import { useCurrentWeather } from '../hooks/useCurrentWeather';
import { weatherInterpretationRu } from '../utils/weatherCodeMap';

interface WeatherCardProps {
  city: string;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ city }) => {
  const navigate = useNavigate();
  const { coordinates, loading: loadingCoords, error: coordsError } = useGeocoding(city);
  const { weather, loading: loadingWeather, error: weatherError } = useCurrentWeather(coordinates);

  const handleForecastClick = () => {
    if (coordinates) {
      navigate(`/weather/${encodeURIComponent(city)}?lat=${coordinates.lat}&lng=${coordinates.lng}`);
    }
  };

  if (loadingCoords || loadingWeather) {
    return (
      <Card style={{ width: '18rem', margin: '1rem' }}>
        <Card.Body className="text-center">
          <Spinner animation="border" />
          <p>Загрузка...</p>
        </Card.Body>
      </Card>
    );
  }

  if (coordsError || weatherError || !weather) {
    return (
      <Card style={{ width: '18rem', margin: '1rem' }}>
        <Card.Body>
          <Card.Title>{city}</Card.Title>
          <Card.Text className="text-danger">Ошибка загрузки данных</Card.Text>
        </Card.Body>
      </Card>
    );
  }

  const weatherText = weatherInterpretationRu[weather.weathercode] || 'Неизвестно';

  return (
    <Card style={{ width: '18rem', margin: '1rem' }}>
      <Card.Body>
        <Card.Title>{city}</Card.Title>
        <Card.Text>
          Температура: {weather.temperature}°C<br />
          {weatherText}<br />
          Ветер: {weather.windspeed} м/с
        </Card.Text>
        <Button variant="primary" onClick={handleForecastClick}>
          Смотреть прогноз
        </Button>
      </Card.Body>
    </Card>
  );
};

export default WeatherCard;