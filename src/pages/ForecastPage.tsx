import React, { useEffect, useState } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { Table, Spinner, Container } from 'react-bootstrap';
import { weatherInterpretationRu } from '../utils/weatherCodeMap';

interface DailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  weathercode: number[];
}

const ForecastPage: React.FC = () => {
  const { city } = useParams<{ city: string }>();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const lat = queryParams.get('lat');
  const lng = queryParams.get('lng');

  const [forecast, setForecast] = useState<DailyForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lat || !lng) return;

    const fetchForecast = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=GMT`
        );
        const data = await res.json();
        setForecast({
          time: data.daily.time,
          temperature_2m_max: data.daily.temperature_2m_max,
          temperature_2m_min: data.daily.temperature_2m_min,
          weathercode: data.daily.weathercode
        });
      } catch (err) {
        setError('Не удалось загрузить прогноз');
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [lat, lng]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Загрузка прогноза...</p>
      </Container>
    );
  }

  if (error || !forecast) {
    return (
      <Container className="text-center mt-5">
        <p className="text-danger">{error || 'Ошибка загрузки'}</p>
        <Link to="/">← Назад на главную</Link>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <Link to="/">← Назад на главную</Link>
      <h1 className="my-4">Прогноз погоды для {decodeURIComponent(city || '')}</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Мин. температура</th>
            <th>Макс. температура</th>
            <th>Погода</th>
          </tr>
        </thead>
        <tbody>
          {forecast.time.map((date, idx) => (
            <tr key={date}>
              <td>{formatDate(date)}</td>
              <td>{Math.round(forecast.temperature_2m_min[idx])}°C</td>
              <td>{Math.round(forecast.temperature_2m_max[idx])}°C</td>
              <td>{weatherInterpretationRu[forecast.weathercode[idx]] || 'Неизвестно'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ForecastPage;