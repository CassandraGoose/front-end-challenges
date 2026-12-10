import { weatherIcons, type HourlyWeather } from "../structure";

export default function HourlyTile({
  hourlyData,
}: {
  hourlyData: HourlyWeather[];
}) {
  function formatTime(date: string) {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
    });
  }

  return (
    <section className="bg-card-bg flex flex-col justify-between rounded-xl p-4 space-y-4 col-start-2 row-start-2 row-end-7 h-full min-w-64">
      <h3 className="self-start py-4">Hourly forecast</h3>
      {hourlyData.map((data: HourlyWeather) => (
        <div
          key={data.hour}
          className="w-full rounded-xl flex justify-between items-center bg-light-card-bg p-1 pl-2 pr-4 border-1 border-card-border"
        >
          <div className="flex justiy-start items-center">
            <img
              className="max-h-10"
              src={weatherIcons[data.weather_code].icon}
              alt={`icon for ${weatherIcons[data.weather_code].name}`}
            />
            <p>{formatTime(data.hour)}</p>
          </div>
          <p className="text-xs">
            {Math.round(data.temperature)} {data.unit.split("")[0]}
          </p>
        </div>
      ))}
    </section>
  );
}
