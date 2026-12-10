import { useEffect, useState } from "react";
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
import DailyForecastTile from "./components/dailyForecastTile";
import FeelsLikeTile from "./components/feelsLikeTile";
import loadingIcon from './assets/icon-loading.svg';
import UnitNav from "./components/unitNav";

function App() {
  const [searchTerm, setSearchTerm] = useState(
    () => new URLSearchParams(window.location.search).get("q") ?? "",
  );

  const [unit, setUnit] = useState<"fahrenheit" | "celsius">("fahrenheit");

  const {
    isError: isLocationError,
    isPending: isLocationPending,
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
  } = useWeather(latitude, longitude, unit);

  function onSearch(query: string) {
    setSearchTerm(query);
    const url = new URL(window.location.href);
    url.searchParams.set("q", query);
    window.history.pushState(null, "", url);
  }

  useEffect(() => {
    function onPopState() {
      setSearchTerm(new URLSearchParams(window.location.search).get("q") ?? "");
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const noResults = !!locationData && !place;
  const errors = isWeatherError || isLocationError;
  const loading = isWeatherFetching || isLocationFetching;

  const showWelcome = isLocationPending && !isLocationFetching;

  const hourlyData = weatherData ? formatHourlyWeather(weatherData) : [];
  const currentData = weatherData ? combineCurrentWeather(weatherData) : null;
  const dailyData = weatherData ? formatDailyWeather(weatherData) : [];

  const ready = !noResults && !errors && !loading && !showWelcome;

  return (
    <div className="flex flex-col justify-center items-center">
      <UnitNav setUnit={setUnit} />
      <main className="space-y-4 md:space-y-0 p-12 pt-8 md:gap-8 md:gap-x-6 md:grid md:grid-cols-[25fr_12fr] md:grid-rows-[auto_repeat(4,1fr)_0.6fr] w-full md:max-w-[1216px] md:mx-auto">
        <Search onSearch={onSearch} errors={errors} initialQuery={searchTerm} />
        {loading && <div className="flex justify-center items-center col-span-2 row-start-3">
            <img className="h-40 " src={loadingIcon} alt="loading..." />
          </div>}

          {showWelcome && <main className="flex justify-center items-center col-span-2">
            <h2 className="text-4xl">Welcome, friend.</h2>
          </main>}

          {noResults && <div className="flex justify-center items-center col-span-2 row-start-2">Hmmm...we couldnt' find that location.</div>}

          {ready &&   <>
            <MainLocationTile
              locationTitle={locationTitle}
              currentData={currentData}
            />
            {currentData && <FeelsLikeTile currentData={currentData} />}
            <DailyForecastTile dailyData={dailyData} />
            <HourlyTile hourlyData={hourlyData} />
          </>}
      </main>
    </div>
  );
}

export default App;
