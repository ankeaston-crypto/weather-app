import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import WeatherCard from '../components/WeatherCard';
import AutocompleteInput from '../components/AutocompleteInput';
import { cities } from '../utils/weatherCodeMap';

const HomePage: React.FC = () => {
  return (
    <Container>
      <h1 className="my-4">Погода в городах</h1>

      {/* Блок автокомплита (задание повышенного уровня) */}
      <div className="mb-5">
        <h5>Или найдите любой город:</h5>
        <AutocompleteInput />
      </div>

      <Row>
        {cities.map(city => (
          <Col key={city} xs={12} sm={6} md={4} lg={3}>
            <WeatherCard city={city} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default HomePage;