import { useQuery } from "@tanstack/react-query";
import { getFilms } from "../lib/swapiApi";
import swapiKeys from "./queryKeys";

export default function useFilmsQuery() {
  return useQuery({
    queryKey: swapiKeys.films,
    queryFn: ({ signal }) => getFilms(signal).then((res) => res.data),
  });
}
