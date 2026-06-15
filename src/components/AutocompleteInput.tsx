import React, { useState, useEffect, useRef } from 'react';
import { Form, ListGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

interface Suggestion {
  name: string;
  latitude: number;
  longitude: number;
}

const AutocompleteInput: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchSuggestions = async (query: string) => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    try {
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}`);
      const data = await res.json();
      if (data.results) {
        const cities = data.results.map((item: any) => ({
          name: item.name,
          latitude: item.latitude,
          longitude: item.longitude
        }));
        setSuggestions(cities);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    } catch (error) {
      console.error('Ошибка поиска городов:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    fetchSuggestions(value);
  };

  const handleSelectCity = (city: Suggestion) => {
    setInputValue(city.name);
    setShowSuggestions(false);
    navigate(`/weather/${encodeURIComponent(city.name)}?lat=${city.latitude}&lng=${city.longitude}`);
  };

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
      <Form.Control
        type="text"
        placeholder="Введите название города..."
        value={inputValue}
        onChange={handleInputChange}
      />
      {showSuggestions && suggestions.length > 0 && (
        <ListGroup style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 1000 }}>
          {suggestions.map((suggestion, idx) => (
            <ListGroup.Item
              key={idx}
              action
              onClick={() => handleSelectCity(suggestion)}
            >
              {suggestion.name}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
    </div>
  );
};

export default AutocompleteInput;