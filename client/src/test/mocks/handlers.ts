import { http, HttpResponse } from "msw";
import { mockFilm, mockPerson, mockPlanet, mockSpecies } from "./fixtures";

export const handlers = [
  http.get("https://swapi.info/api/people", () => HttpResponse.json([mockPerson])),
  http.get("https://swapi.info/api/species", () => HttpResponse.json(mockSpecies)),
  http.get("https://swapi.info/api/planets", () => HttpResponse.json([mockPlanet])),
  http.get("https://swapi.info/api/films", () => HttpResponse.json([mockFilm])),
];
