import { useQuery } from "@tanstack/react-query";
import { getPlanets } from "../lib/swapiApi";
import swapiKeys from "./queryKeys";

export default function usePlanetsQuery() {
  return useQuery({
    queryKey: swapiKeys.planets,
    queryFn: ({ signal }) => getPlanets(signal).then((res) => res.data),
  });
}
