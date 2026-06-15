export type Coordinates = {
  lat: number;
  lng: number;
};

export type CurrentWeather = {
  temperature: number;
  windspeed: number;
  weathercode: number;
};

export type CityWeather = {
  name: string;
  coordinates: Coordinates | null;
  current: CurrentWeather | null;
  loading: boolean;
  error: string | null;
};