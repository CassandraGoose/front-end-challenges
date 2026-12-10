import type { DailyWeather } from "../structure";

export default function ForecastCard({
  title,
  dayData,
  icon,
}: {
  title: string;
  dayData: DailyWeather;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-light-card-bg rounded-xl p-4 flex flex-col flex-1 justify-between items-start h-full border-1 border-card-border gap-4">
      <p className="font-thin">{title}</p>
      {icon}
      <div className="flex justify-between items-centerfont-thin w-full text-xs">
        <p>{Math.round(dayData.min_temperature)}{dayData.unit.split('')[0]}</p>
        <p>{Math.round(dayData.max_temperature)}{dayData.unit.split('')[0]}</p>
      </div>
    </div>
  );
}
