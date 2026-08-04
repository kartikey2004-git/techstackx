import swapiClient from "./swapiClient";
import { Film, Person, Planet, Species } from "../types";

const getPeople = (signal?: AbortSignal) => swapiClient.get<Person[]>("/people", { signal });

const getSpecies = (signal?: AbortSignal) => swapiClient.get<Species[]>("/species", { signal });

const getPlanets = (signal?: AbortSignal) => swapiClient.get<Planet[]>("/planets", { signal });

const getFilms = (signal?: AbortSignal) => swapiClient.get<Film[]>("/films", { signal });

export { getPeople, getSpecies, getPlanets, getFilms };
