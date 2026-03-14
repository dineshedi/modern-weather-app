import React from "react";
import { Cloud } from "lucide-react";
import { Droplets, Wind, Eye, Gauge, Sunrise, Sunset } from "lucide-react";
import WeatherIcon from "./Weathericon";

const CurrentWeather = ({ weather }) => {
  console.log(weather, "Current Weatherrr");
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const weatherDetails = [
    { icon: Droplets, label: "Humidity", value: `${weather?.main?.humidity}%` },
    { icon: Wind, label: "Wind", value: `${weather?.wind?.speed} m/s` },
    {
      icon: Eye,
      label: "Visibility",
      value: `${(weather?.visibility / 1000).toFixed(1)} km`,
    },
    { icon: Gauge, label: "Pressure", value: `${weather?.main?.pressure} hPa` },
    {
      icon: Sunrise,
      label: "Sunrise",
      value: formatTime(weather?.sys?.sunrise),
    },
    { icon: Sunset, label: "Sunset", value: formatTime(weather?.sys?.sunset) },
  ];

  function capitalizeWords(str) {
    return (
      str &&
      str
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    );
  }

  return (
    <div className="current-weather-container">
      <div className="current-weather-main">
        <div className="current-weather-first-section">
          <div>
            <span className="current-weather-city-name gradient-text">
              {weather?.name}, {weather?.sys?.country}
            </span>
          </div>
          <div className="current-weather-temp">
            <div className="current-weather-current-icon">
              <WeatherIcon iconCode={weather?.weather[0]?.icon} size={100} />
            </div>
            <div className="current-weather-temp-value">
              <span>{Math.round(weather?.main?.temp)}°</span>
              <p>{capitalizeWords(weather?.weather[0]?.description)}</p>
            </div>
          </div>
          <div className="current-weather-other">
            <span>H: {Math.round(weather?.main?.temp_max)}° </span>
            <span>L: {Math.round(weather?.main?.temp_min)}°</span>
            <span>Feels like: {Math.round(weather?.main?.feels_like)}°</span>
          </div>
        </div>
        <div className="current-weather-second-section">
          <div className="current-weather-meta-detail-container">
            {weatherDetails?.map((data) => {
              return (
                <div className="current-weather-meta-detail">
                  <data.icon />
                  <span className="current-weather-meta-detail-label">
                    {data?.label}
                  </span>
                  <span className="current-weather-meta-detail-value">
                    {data?.value}
                  </span>
                  {/* <span className="current-weather-meta-detail-value">{data?.value}</span> */}
                </div>
              );
            })}
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default CurrentWeather;
