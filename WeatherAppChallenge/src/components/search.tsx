import { useState } from "react";
import searchIcon from "../assets/icon-search.svg";



function Search({
  onSearch,
  errors,
}: {
  onSearch: (query: string) => void;
  errors: boolean;
}) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    onSearch(query);
  }

  return (
    <div className="flex flex-col justify-center items-center space-y-8 col-span-6">
      <h1 className="text-3xl">Hows the Sky looking today?</h1>
      <form
        className="flex justify-around items-center space-x-4 relative"
        onSubmit={handleSubmit}
      >
        <img
          src={searchIcon}
          alt=""
          aria-hidden="true"
          className="w-5 shrink-0 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
        />
        <input
          type="search"
          placeholder="Search for a place..."
          className="bg-card-bg rounded-md p-2 pl-10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        ></input>
        <button
          className="bg-accent rounded-md p-2 cursor-pointer"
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
