import React from "react";
import { Cloud } from "lucide-react";
import WeatherIcon from "./Weathericon";

const WeatherForecast = ({ forecast }) => {
  //   const foreCast = [
  //     {
  //       time: "2PM",
  //       temp: 20,
  //     },
  //     {
  //       time: "4PM",
  //       temp: 20,
  //     },
  //     {
  //       time: "6PM",
  //       temp: 20,
  //     },
  //   ];
  console.log(forecast, "Fore Casttt Dataaaaaaa65686");

  const hourlyForecast = forecast?.list?.slice(0, 10);
  console.log(hourlyForecast, "Hourly Forecast");
  const dailyForecast = forecast?.list
    ?.filter((item) => item.dt_txt.includes("12:00:00"))
    ?.slice(0, 5);

  const formatHour = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
  };

  const formatDay = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const formatDate = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="weather-forecast-container">
      <div className="weather-forecast-main">
        <div className="weather-forecast-main-title">
          <span>Hourly Forecast</span>
        </div>
        <div className="weather-forecast-main-content">
          <div className="weather-forecast-main-content-list">
            {hourlyForecast?.map((data, index) => {
              return (
                <div className="weather-forecast-list-item">
                  <span className="weather-forecast-time">
                    {" "}
                    {index === 0 ? "Now" : formatHour(data?.dt_txt)}
                  </span>
                  <div>
                    <WeatherIcon iconCode={data?.weather[0]?.icon} />
                  </div>
                  <span className="weather-forecast-temp">
                    {" "}
                    {Math.round(data?.main.temp)}°
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherForecast;
