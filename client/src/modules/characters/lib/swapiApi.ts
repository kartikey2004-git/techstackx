import swapiClient from "./swapiClient";
import { Film, Person, Planet, Species } from "../types";

const getPeople = () => swapiClient.get<Person[]>("/people");

const getSpecies = () => swapiClient.get<Species[]>("/species");

const getPlanets = () => swapiClient.get<Planet[]>("/planets");

const getFilms = () => swapiClient.get<Film[]>("/films");

export { getPeople, getSpecies, getPlanets, getFilms };
