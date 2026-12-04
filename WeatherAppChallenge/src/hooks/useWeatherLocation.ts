import { useQuery } from "@tanstack/react-query";
import { getLocation } from "../services/weather";

export function useLocation(location: string) {
  return useQuery({
    queryKey: ["weather", location],
    queryFn: () => getLocation(location),
    enabled: location.trim().length > 0
  })
}

