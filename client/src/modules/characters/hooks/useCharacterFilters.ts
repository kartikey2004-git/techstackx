import { useMemo, useState } from "react";
import { useDebounce } from "src/hooks/useDebounce";
import { CHARACTERS_PAGE_SIZE } from "../lib/constants";
import { Character } from "../types";

export const ALL_FILTER = "all";

function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

export default function useCharacterFilters(characters: Character[]) {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 250);

  const [species, setSpecies] = useState(ALL_FILTER);
  const [homeworld, setHomeworld] = useState(ALL_FILTER);
  const [film, setFilm] = useState(ALL_FILTER);
  const [page, setPage] = useState(1);

  const filterOptions = useMemo(
    () => ({
      species: uniqueSorted(characters.map((character) => character.speciesName)),
      homeworld: uniqueSorted(characters.map((character) => character.homeworldName)),
      film: uniqueSorted(characters.flatMap((character) => character.filmTitles)),
    }),
    [characters]
  );

  const filteredCharacters = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    return characters.filter((character) => {
      if (query && !character.name.toLowerCase().includes(query)) return false;
      if (species !== ALL_FILTER && character.speciesName !== species) return false;
      if (homeworld !== ALL_FILTER && character.homeworldName !== homeworld) return false;
      if (film !== ALL_FILTER && !character.filmTitles.includes(film)) return false;
      return true;
    });
  }, [characters, debouncedSearch, species, homeworld, film]);

  const pageCount = Math.max(1, Math.ceil(filteredCharacters.length / CHARACTERS_PAGE_SIZE));
  
  const safePage = Math.min(page, pageCount);

  const paginatedCharacters = useMemo(
    () => filteredCharacters.slice((safePage - 1) * CHARACTERS_PAGE_SIZE, safePage * CHARACTERS_PAGE_SIZE),
    [filteredCharacters, safePage]
  );

  const updateSearch = (value: string) => {
    setSearchInput(value);
    setPage(1);
  };

  const updateSpecies = (value: string) => {
    setSpecies(value);
    setPage(1);
  };

  const updateHomeworld = (value: string) => {
    setHomeworld(value);
    setPage(1);
  };

  const updateFilm = (value: string) => {
    setFilm(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearchInput("");
    setSpecies(ALL_FILTER);
    setHomeworld(ALL_FILTER);
    setFilm(ALL_FILTER);
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(searchInput) || species !== ALL_FILTER || homeworld !== ALL_FILTER || film !== ALL_FILTER;

  return {
    searchInput,
    updateSearch,
    species,
    updateSpecies,
    homeworld,
    updateHomeworld,
    film,
    updateFilm,
    filterOptions,
    hasActiveFilters,
    clearFilters,
    page: safePage,
    setPage,
    pageCount,
    filteredCount: filteredCharacters.length,
    paginatedCharacters,
  };
}
