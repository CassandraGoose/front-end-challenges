export type HourlyWeather = {
  hour: string;
  temperature: string;
  unit: string;
};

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
    <section className="col-span-2 row-span-5 bg-card-bg flex flex-col justify-between rounded-xl p-4 items-center">
      <h3 className="self-start">Hourly forecast</h3>
      {hourlyData.map((data: HourlyWeather) => (
        <div
          key={data.hour}
          className="w-full py-4 rounded-xl flex justify-between items-center bg-light-card-bg p-6"
        >
          <p>{formatTime(data.hour)}</p>
          <p>
            {data.temperature} {data.unit}
          </p>
        </div>
      ))}
    </section>
  );
}
