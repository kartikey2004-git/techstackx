import { useQuery } from "@tanstack/react-query";
import { getSpecies } from "../lib/swapiApi";
import swapiKeys from "./queryKeys";

export default function useSpeciesQuery() {
  return useQuery({
    queryKey: swapiKeys.species,
    queryFn: () => getSpecies().then((res) => res.data),
  });
}
