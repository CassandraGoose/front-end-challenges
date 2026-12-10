import { weatherIcons, type CurrentWeather } from "../structure";
import Overcast from '../assets/weatherIcons/icon-overcast.webp';

export default function MainLocationTile({
  locationTitle,
  currentData,
}: {
  locationTitle: string;
  currentData: CurrentWeather | null;
}) {
  const weatherInfo = (currentData && weatherIcons[currentData.weather_code]) ?? { icon: Overcast, name: "overcast" };
  return (
    <section className="md:bg-[url('/public/bg-today-large.svg')] bg-[url('/public/bg-today-small.svg')] bg-no-repeat bg-cover bg-center flex flex-col md:flex-row justify-between items-center p-6 rounded-xl md:row-span-2">
      <span className="space-y-4">
        <h2 className="text-3xl font-bold text-center md:text-start">{locationTitle}</h2>
        <p className="font-thin text-lg md:text-start text-center">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </span>
      <span className="w-full md:w-auto">
        {currentData && (
          <div className="flex md:justify-around justify-between items-center md:space-x-12 md:w-auto w-full">
            <img className="max-h-20" src={weatherInfo.icon} alt={`icon for ${weatherInfo.name}`} />
            <p className="md:text-8xl text-7xl italic font-bold">
              {Math.round(currentData.temperature_2m)}{currentData.temperature_unit.split('')[0]}
            </p>
          </div>
        )}
      </span>
    </section>
  );
}
