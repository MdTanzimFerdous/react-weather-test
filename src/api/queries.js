import { useQuery } from "@tanstack/react-query";
import client from "./client";
import { WEATHER, FORECAST } from "./endpoints";

// Replace with your actual API key (better to use env variable)
const API_KEY = "43c951499917eb794b6e9ebc6b7c1330";

const fetchWeather = async (city = "Sylhet") => {
    const res = await client.get(WEATHER, {
        params: {
            q: city,
            appid: API_KEY,
            units: "metric"
        }
    });
    return res.data;
};

const fetchForecast = async (city = "Sylhet") => {
    const res = await client.get(FORECAST, {
        params: {
            q: city,
            appid: API_KEY,
            units: "metric"
        }
    });
    // console.log(res.data)
    return res.data;
}

export const useWeather = (city) =>
    useQuery({
        queryKey: ["weather", city],
        queryFn: () => fetchWeather(city),
        staleTime: 5 * 60 * 1000, // cache for 5 mins
    });

export const useForecast = (city) => 
    useQuery({
        queryKey: ["list", city],
        queryFn: () => fetchForecast(city),
        staleTime: 5 * 60 * 1000
    });
