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
  const [visibleCount, setVisibleCount] = useState(CHARACTERS_PAGE_SIZE);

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

  const visibleCharacters = useMemo(
    () => filteredCharacters.slice(0, visibleCount),
    [filteredCharacters, visibleCount]
  );

  const hasMore = visibleCount < filteredCharacters.length;

  const loadMore = () => setVisibleCount((prev) => prev + CHARACTERS_PAGE_SIZE);

  const updateSearch = (value: string) => {
    setSearchInput(value);
    setVisibleCount(CHARACTERS_PAGE_SIZE);
  };

  const updateSpecies = (value: string) => {
    setSpecies(value);
    setVisibleCount(CHARACTERS_PAGE_SIZE);
  };

  const updateHomeworld = (value: string) => {
    setHomeworld(value);
    setVisibleCount(CHARACTERS_PAGE_SIZE);
  };

  const updateFilm = (value: string) => {
    setFilm(value);
    setVisibleCount(CHARACTERS_PAGE_SIZE);
  };

  const clearFilters = () => {
    setSearchInput("");
    setSpecies(ALL_FILTER);
    setHomeworld(ALL_FILTER);
    setFilm(ALL_FILTER);
    setVisibleCount(CHARACTERS_PAGE_SIZE);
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
    filteredCount: filteredCharacters.length,
    visibleCharacters,
    hasMore,
    loadMore,
  };
}
