import logo from "../assets/logo.svg";
import units from "../assets/icon-units.svg";
import dropdown from "../assets/icon-dropdown.svg";

export default function unitNav({
  setUnit,
}: {
  setUnit: (unit: "fahrenheit" | "celsius") => void;
}) {
  return (
    <nav className="flex justify-between items-center md:w-full py-6 md:px-12 max-w-[1216px]">
      <h4>
        <img className="w-3/4 md:w-full" src={logo} alt="weather now logo" />
      </h4>
      <div className="relative">
        <img
          src={units}
          alt="unit icon"
          className="w-4 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        />
        <select
          onChange={(e) => setUnit(e.target.value as "fahrenheit" | "celsius")}
          aria-label="Temperature unit"
          className="bg-card-bg rounded-lg py-1 md:py-3 pr-9 pl-10 field-sizing-content appearance-none"
        >
          <option value="fahrenheit" selected>
            Fahrenheit
          </option>
          <option value="celsius">Celsius</option>
        </select>
        <img
          src={dropdown}
          alt=""
          className="w-3 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        />
      </div>
    </nav>
  );
}
