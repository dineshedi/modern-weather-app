import { useState } from "react";

const API_KEY = "0f3918a4c04aa80d4efec82bb43ae935";

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    console.log(city, "City");
    setLoading(true);
    setError(null);

    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );

      if (!weatherRes.ok) {
        throw new Error("City not found");
      }

      const weatherData = await weatherRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );

      const forecastData = await forecastRes.json();

      console.log(forecastData, "Forecast Data");
      console.log(weatherData, "Weather Data");

      setWeather(weatherData); // ✅ FULL OBJECT
      setForecast(forecastData); // ✅ FULL OBJECT
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByLocation = async (lat, lon) => {
    setLoading(true);
    setError(null);

    console.log(lat, "Latitudee");

    console.log(lon, "Longitude");

    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );

      const weatherData = await weatherRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );

      const forecastData = await forecastRes.json();

      setWeather(weatherData); // ✅
      setForecast(forecastData); // ✅
    } catch (err) {
      setError("Failed to fetch weather data");
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    forecast,
    loading,
    error,
    fetchWeather,
    fetchWeatherByLocation,
  };
};
