import { useMemo } from "react";
import usePeopleQuery from "./usePeopleQuery";
import useSpeciesQuery from "./useSpeciesQuery";
import usePlanetsQuery from "./usePlanetsQuery";
import useFilmsQuery from "./useFilmsQuery";
import { getIdFromUrl } from "../lib/id";
import { Character } from "../types";

export default function useCharacters() {
  const peopleQuery = usePeopleQuery();
  const speciesQuery = useSpeciesQuery();
  const planetsQuery = usePlanetsQuery();
  const filmsQuery = useFilmsQuery();

  const isLoading =
    peopleQuery.isLoading || speciesQuery.isLoading || planetsQuery.isLoading || filmsQuery.isLoading;

  const isFetching =
    peopleQuery.isFetching || speciesQuery.isFetching || planetsQuery.isFetching || filmsQuery.isFetching;

  const isError = peopleQuery.isError || speciesQuery.isError || planetsQuery.isError || filmsQuery.isError;

  const characters = useMemo<Character[]>(() => {
    if (!peopleQuery.data) return [];

    const speciesNameByUrl = new Map(speciesQuery.data?.map((species) => [species.url, species.name]));
    const planetNameByUrl = new Map(planetsQuery.data?.map((planet) => [planet.url, planet.name]));
    const filmTitleByUrl = new Map(filmsQuery.data?.map((film) => [film.url, film.title]));

    return peopleQuery.data.map((person) => ({
      ...person,
      id: getIdFromUrl(person.url),
      speciesName: person.species.length === 0 ? "Human" : (speciesNameByUrl.get(person.species[0]) ?? "Unknown"),
      homeworldName: planetNameByUrl.get(person.homeworld) ?? "Unknown",
      filmTitles: person.films
        .map((filmUrl) => filmTitleByUrl.get(filmUrl))
        .filter((title): title is string => Boolean(title)),
    }));
  }, [peopleQuery.data, speciesQuery.data, planetsQuery.data, filmsQuery.data]);

  const refetch = () => {
    peopleQuery.refetch();
    speciesQuery.refetch();
    planetsQuery.refetch();
    filmsQuery.refetch();
  };

  return { characters, isLoading, isFetching, isError, refetch };
}
