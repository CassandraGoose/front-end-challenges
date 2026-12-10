import { weatherIcons, type DailyWeather } from "../structure";
import ForecastCard from "./forecastCard";
import Overcast from "../assets/weatherIcons/icon-overcast.webp";

export default function DailyForecastTile({
  dailyData,
}: {
  dailyData: DailyWeather[];
}) {
  return (
    <section className="rounded-xl space-y-4 row-span-2">
      <h4 className="text-xl">Daily Forecast</h4>

      <div className="md:flex md:justify-between md:items-center md:space-x-3 grid grid-cols-3 gap-6 md:gap-0">
        {dailyData.map((dayData) => {
          const weatherInfo = weatherIcons[dayData.weather_code];
          return (
            <ForecastCard
              title={new Date(dayData.time).toLocaleDateString("en-US", {
                weekday: "short",
              })}
              icon={
                <img
                  src={weatherInfo.icon ?? Overcast}
                  alt={`Icon for ${weatherInfo.name}`}
                />
              }
              dayData={dayData}
              key={dayData.time}
            />
          );
        })}
      </div>
    </section>
  );
}
