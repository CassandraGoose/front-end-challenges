import { useQuery } from "@tanstack/react-query";
import { getWeather } from "../services/weather";

export function useWeather(latitude: number, longitude: number, unit: string) {
  return useQuery({
    queryKey: ["weather", latitude, longitude, unit],
    queryFn: () => getWeather(latitude, longitude, unit),
    enabled: latitude !== 0 && longitude !== 0,
  })
}
