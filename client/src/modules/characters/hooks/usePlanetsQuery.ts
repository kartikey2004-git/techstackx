import { useQuery } from "@tanstack/react-query";
import { getPlanets } from "../lib/swapiApi";
import swapiKeys from "./queryKeys";

export default function usePlanetsQuery() {
  return useQuery({
    queryKey: swapiKeys.planets,
    queryFn: () => getPlanets().then((res) => res.data),
  });
}
