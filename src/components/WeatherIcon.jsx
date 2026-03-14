import React from "react";
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
  Moon,
  CloudMoon,
  CloudSun,
} from "lucide-react";

const WeatherIcon = ({ iconCode, size = 24 }) => {
  const isNight = iconCode?.includes("n");

  const getIcon = () => {
    const code = iconCode?.slice(0, 2);

    switch (code) {
      case "01": // clear sky
        return isNight ? Moon : Sun;
      case "02": // few clouds
        return isNight ? CloudMoon : CloudSun;
      case "03": // scattered clouds
      case "04": // broken/overcast clouds
        return Cloud;
      case "09": // shower rain
        return CloudDrizzle;
      case "10": // rain
        return CloudRain;
      case "11": // thunderstorm
        return CloudLightning;
      case "13": // snow
        return CloudSnow;
      case "50": // mist
        return CloudFog;
      default:
        return Cloud;
    }
  };

  const Icon = getIcon();

  return <Icon size={size} />;
};

export default WeatherIcon;
