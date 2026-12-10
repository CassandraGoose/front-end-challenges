import type { CurrentWeather } from "../structure";
import InfoCard from "./infoCard";

export default function FeelsLikeTile({
  currentData,
}: {
  currentData: CurrentWeather;
}) {
  return (
    <div className="rounded-xl md:flex md:justify-between md:items-center md:space-x-6 grid grid-cols-2 gap-6 md:gap-0">
      <InfoCard title="Feels Like">
        {currentData && (
          <p className="md:text-3xl text-2xl font-thin">
            {Math.round(currentData.apparent_temperature)}
            {currentData.temperature_unit.split("")[0]}
          </p>
        )}
      </InfoCard>
      <InfoCard title="Humidity">
        {currentData && (
          <p className="md:text-3xl text-2xl font-thin">
            {currentData.relative_humidity_2m}
            {currentData.humidity_unit}
          </p>
        )}
      </InfoCard>
      <InfoCard title="Wind">
        {currentData && (
          <p className="md:text-3xl text-2xl font-thin">
            {currentData.wind_speed_10m} {currentData.wind_unit}
          </p>
        )}
      </InfoCard>
      <InfoCard title="Precipitation">
        {currentData && (
          <p className="md:text-3xl text-2xl font-thin">
            {currentData.precipitation} {currentData.precipitation_unit}
          </p>
        )}
      </InfoCard>
    </div>
  );
}
