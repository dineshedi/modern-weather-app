import React from "react";
import { Cloud } from "lucide-react";
import WeatherIcon from "./Weathericon";

const FutureForecast = ({ forecast }) => {
  const dailyForecast = forecast?.list
    ?.filter((item) => item.dt_txt.includes("12:00:00"))
    ?.slice(0, 5);

  const formatDay = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  const formatDate = (dtTxt) => {
    const date = new Date(dtTxt);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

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
    <div className="future-forecast-container">
      <div className="future-forecast-main">
        <div className="weather-forecast-main-title">
          <span>5 Day Forecast</span>
        </div>
        <div className="future-forecast-main-content">
          {dailyForecast?.map((data) => {
            return (
              <div className="future-forecast-main-content-list">
                <div className="future-forecast-item-icon-info">
                  <div className="future-forecast-item-icon">
                    <WeatherIcon iconCode={data?.weather[0]?.icon} />
                  </div>
                  <div className="future-forecast-item-info">
                    <span className="future-forecast-item-info-title">
                      {capitalizeWords(data?.weather[0]?.description)}
                    </span>
                    <span className="future-forecast-item-info-temp">20°C</span>
                  </div>
                </div>
                <div className="future-forecast-show-date">
                  <span>{formatDate(data?.dt_txt)}</span>
                  {/* <span>02</span> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FutureForecast;
