import { useState } from "react";
import "./App.css";
import Search from "./components/search";
import { useLocation } from "./hooks/useWeatherLocation";
import { useWeather } from "./hooks/useWeather";
import {
  combineCurrentWeather,
  formatDailyWeather,
  formatHourlyWeather,
} from "./services/weather";
import MainLocationTile from "./components/mainLocationTile";
import HourlyTile from "./components/hourlyTile";
import InfoCard from "./components/infoCard";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    isError: isLocationError,
    data: locationData,
    isFetching: isLocationFetching,
  } = useLocation(searchTerm);

  const place = locationData?.results?.[0];

  const locationTitle = place ? `${place.name}, ${place.country}` : "";

  const latitude = place ? place.latitude : 0;
  const longitude = place ? place.longitude : 0;

  const {
    isError: isWeatherError,
    data: weatherData,
    isFetching: isWeatherFetching,
  } = useWeather(latitude, longitude);

  function onSearch(query: string) {
    setSearchTerm(query);
  }

  const errors = isWeatherError || isLocationError;
  const loading = isWeatherFetching || isLocationFetching;

  const hourlyData = weatherData ? formatHourlyWeather(weatherData) : [];

  const currentData = weatherData ? combineCurrentWeather(weatherData) : null;
  console.log("hello", weatherData);
  const dailyData = weatherData ? formatDailyWeather(weatherData) : [];

  return (
    <main className="p-12 space-y-8 grid grid-cols-6 grid-rows-5">
      <Search onSearch={onSearch} errors={errors} />
      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <MainLocationTile
            locationTitle={locationTitle}
            currentData={currentData}
          />
          <HourlyTile hourlyData={hourlyData} />
          <div className="col-span-4 row-auto  rounded-xl flex justify-between items-center">
            <InfoCard title="Feels Like">
              {currentData && (
                <>
                  <p>
                    {currentData.apparent_temperature}{" "}
                    {currentData.temperature_unit}
                  </p>
                </>
              )}
            </InfoCard>
            <InfoCard title="Humidity">
              {currentData && (
                <>
                  <p>
                    {currentData.relative_humidity_2m}{" "}
                    {currentData.humidity_unit}%{" "}
                  </p>
                </>
              )}
            </InfoCard>
            <InfoCard title="Wind">
              {currentData && (
                <>
                  <p>
                    {currentData.wind_speed_10m} {currentData.wind_unit}
                  </p>
                </>
              )}
            </InfoCard>
            <InfoCard title="Precipitation">
              {currentData && (
                <>
                  <p>
                    {currentData.precipitation} {currentData.precipitation_unit}
                  </p>
                </>
              )}
            </InfoCard>
          </div>
          <div className="col-span-4 row-span-2 rounded-xl flex justify-between items-center">
            {weatherData &&
              dailyData.map((dayData) => {
                return (
                  <InfoCard title={new Date(dayData.time).toLocaleDateString("en-US", { weekday: "short"})} key={dayData.time}>
                    <div className="flex flex-col items-center justify-between">
                      <p>{dayData.weather_code}</p>
                      <>
                        <p>{dayData.min_temperature}</p>{" "}
                        <p>{dayData.max_temperature}</p>
                      </>
                    </div>
                  </InfoCard>
                );
              })}
          </div>
        </>
      )}
    </main>
  );
}

export default App;
