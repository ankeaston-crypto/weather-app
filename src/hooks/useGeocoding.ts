import { useState, useEffect } from 'react';
import { Coordinates } from '../types/weather.types';

export const useGeocoding = (cityName: string) => {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!cityName) return;

    const fetchCoordinates = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`
        );
        const data = await res.json();
        const { latitude, longitude } = data.results[0];
        setCoordinates({ lat: latitude, lng: longitude });
      } catch (err) {
        setError('Ошибка получения координат');
      } finally {
        setLoading(false);
      }
    };

    fetchCoordinates();
  }, [cityName]);

  return { coordinates, loading, error };
};