import { useState } from "react";
import searchIcon from "../assets/icon-search.svg";



function Search({
  onSearch,
  errors,
  initialQuery,
}: {
  onSearch: (query: string) => void;
  errors: boolean;
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch(query);
  }

  return (
    <div className="flex flex-col justify-center items-center space-y-12 md:col-span-2 mb-4">
      <h1 className="text-5xl font-grotesque text-center">Hows the Sky looking today?</h1>
      <form
        className="flex md:flex-row flex-col justify-around items-center w-full md:space-x-4 space-y-4 md:space-y-0 relative md:w-1/2"
        onSubmit={handleSubmit}
      >
        <div className="relative w-full">
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="w-5 shrink-0 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
          />
          <input
            type="search"
            placeholder="Search for a place..."
            className="bg-card-bg rounded-xl p-3 pl-10 font-dm w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          ></input>
        </div>
        <button
          className="bg-accent rounded-xl p-3 px-4 cursor-pointer md:w-auto w-full"
          type="submit"
        >
          Search
        </button>
      </form>

      {errors && (
        <span className="text-xs text-red">
          There was a network issue retrieving location weather.
        </span>
      )}
    </div>
  );
}

export default Search;
