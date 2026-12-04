export default function MainLocationTile({
  locationTitle,
  currentData,
}: {
  locationTitle: string;
  currentData: any; //todo
}) {
  return (
    <section className="min-h-64 col-span-4 row-span-2 md:bg-[url('/public/bg-today-large.svg')] bg-no-repeat bg-contain flex justify-between items-center p-6 rounded-xl">
      <span>
        <h2 className="text-2xl">{locationTitle}</h2>
        <p>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </span>
      <span>
        {currentData && (
          <div className="flex justify-around items-center space-x-4">
            <p>icon</p>
            <p>
              {currentData.temperature_2m} {currentData.temperature_unit}
            </p>
          </div>
        )}
      </span>
    </section>
  );
}
