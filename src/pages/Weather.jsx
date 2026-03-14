import { Cloud } from "lucide-react";
import { useWeather } from "../hooks/useWeather";
import React from "react";
import WeatherSearch from "../components/WeatherSearch";
import CurrentWeather from "../components/CurrentWeather";
import WeatherForecast from "../components/WeatherForecast";
import FutureForecast from "../components/FutureForecast";

const Weather = () => {
  const {
    weather,
    forecast,
    loading,
    error,
    fetchWeather,
    fetchWeatherByLocation,
  } = useWeather();

  return (
    <div className="main-container">
      <div className="top-bar">
        <div className="weather-logo">
          <Cloud />
        </div>
        <span className="gradient-text">WeatherApp</span>
      </div>
      <WeatherSearch
        onSearch={fetchWeather}
        onLocationSearch={fetchWeatherByLocation}
        loading={loading}
      />
      {weather && <CurrentWeather weather={weather} />}
      {forecast && (
        <>
          <WeatherForecast forecast={forecast} />
          <FutureForecast forecast={forecast} />
        </>
      )}
    </div>
  );
};

export default Weather;
