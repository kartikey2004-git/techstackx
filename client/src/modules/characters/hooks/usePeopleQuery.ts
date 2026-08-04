import { useQuery } from "@tanstack/react-query";
import { getPeople } from "../lib/swapiApi";
import swapiKeys from "./queryKeys";

export default function usePeopleQuery() {
  return useQuery({
    queryKey: swapiKeys.people,
    queryFn: ({ signal }) => getPeople(signal).then((res) => res.data),
  });
}
