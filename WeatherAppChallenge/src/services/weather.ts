import type { CurrentWeather, DailyWeather, HourlyWeather, LocationResponse, WeatherResponse } from "../structure";

export async function getWeather(latitude: number, longitude: number, unit: string): Promise<WeatherResponse> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,apparent_temperature,weather_code&current=apparent_temperature,weather_code,wind_speed_10m,precipitation,relative_humidity_2m,temperature_2m&temperature_unit=${unit}`,
  );

  if (!response.ok) throw new Error("Failed to fetch weather!");
  return await response.json();
}

export async function getLocation(location: string): Promise<LocationResponse> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=10&language=en&format=json`,
  );
  if (!response.ok) throw new Error("Failed to fetch location.");
  return await response.json();
}

export function formatHourlyWeather(weatherData: WeatherResponse): HourlyWeather[]{
  return weatherData?.hourly.time
    .slice(0, 8)
    .map((time: string, index: number) => {
      return {
        hour: time,
        temperature: weatherData.hourly.temperature_2m[index],
        unit: weatherData.hourly_units.temperature_2m,
        weather_code: weatherData.hourly.weather_code[index],
      };
    });
}

export function combineCurrentWeather(weatherData: WeatherResponse): CurrentWeather {
  return {
    ...weatherData.current,
    temperature_unit: weatherData.current_units.temperature_2m,
    precipitation_unit: weatherData.current_units.precipitation,
    humidity_unit: weatherData.current_units.relative_humidity_2m,
    wind_unit: weatherData.current_units.wind_speed_10m,
  };
}

export function formatDailyWeather(weatherData: WeatherResponse): DailyWeather[] {
  return weatherData.daily.time.map((time: string, index: number) => {
    return {
      time,
      min_temperature: weatherData.daily.temperature_2m_min[index],
      max_temperature: weatherData.daily.temperature_2m_max[index],
      weather_code: weatherData.daily.weather_code[index],
      unit: weatherData.current_units.temperature_2m,
    };
  });
}
