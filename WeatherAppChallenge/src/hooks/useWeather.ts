import { useQuery } from "@tanstack/react-query";
import { getWeather } from "../services/weather";

export function useWeather(latitude: number, longitude: number) {
  return useQuery({
    queryKey: ["weather", latitude, longitude],
    queryFn: () => getWeather(latitude, longitude),
    enabled: latitude !== 0 && longitude !== 0,
  })
}
