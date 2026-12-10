import Sunny from './assets/weatherIcons/icon-sunny.webp';
import Drizzle from './assets/weatherIcons/icon-drizzle.webp';
import Fog from './assets/weatherIcons/icon-fog.webp';
import Overcast from './assets/weatherIcons/icon-overcast.webp';
import PartlyCloudy from './assets/weatherIcons/icon-partly-cloudy.webp';
import Rain from './assets/weatherIcons/icon-rain.webp';
import Snow from './assets/weatherIcons/icon-snow.webp';
import Storm from './assets/weatherIcons/icon-storm.webp';

export type WeatherResponse = {
  current_units: {
    temperature_2m: string;
    apparent_temperature: string;
    relative_humidity_2m: string;
    wind_speed_10m: string;
    precipitation: string;
  };
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    precipitation: number;
    weather_code: number;
  };
  hourly_units: { temperature_2m: string };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    weather_code: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

export type LocationResponse = {
  results?: {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
  }[];
};

export type CurrentWeather = WeatherResponse["current"] & {
  temperature_unit: string;
  precipitation_unit: string;
  humidity_unit: string;
  wind_unit: string;
};

export type DailyWeather = {
  time: string;
  min_temperature: number;
  max_temperature: number;
  weather_code: number;
  unit: string;
};

export type HourlyWeather = {
  hour: string;
  temperature: number;
  unit: string;
  weather_code: number;
};

export const weatherIcons: Record<number, {icon: string, name: string}> = {
  0: { icon: Sunny, name: 'sunny'},
  1: { icon: Sunny, name: 'sunny'},
  2: { icon: PartlyCloudy, name: 'partly cloudy'},
  3: { icon: Overcast, name: 'overcast'},
  45: { icon: Fog, name: 'fog'},
  48: { icon: Fog, name: 'fog'},
  51: { icon: Drizzle, name: 'drizzle'},
  53: { icon: Drizzle, name: 'drizzle'},
  55: { icon: Drizzle, name: 'drizzle'},
  56: { icon: Drizzle, name: 'drizzle'},
  57: { icon: Drizzle, name: 'drizzle'},
  61: { icon: Rain, name: 'rain'},
  63: { icon: Rain, name: 'rain'},
  65: { icon: Rain, name: 'rain'},
  66: { icon: Rain, name: 'rain'},
  67: { icon: Rain, name: 'rain'},
  80: { icon: Rain, name: 'rain'},
  81: { icon: Rain, name: 'rain'},
  82: { icon: Rain, name: 'rain'},
  71: { icon: Snow, name: 'snow'},
  73: { icon: Snow, name: 'snow'},
  75: { icon: Snow, name: 'snow'},
  77: { icon: Snow, name: 'snow'},
  85: { icon: Snow, name: 'snow'},
  86: { icon: Snow, name: 'snow'},
  95: { icon: Storm, name: 'storm'},
  96: { icon: Storm, name: 'storm'},
  99: { icon: Storm, name: 'storm'},
}