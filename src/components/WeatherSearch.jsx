import React, { useState } from "react";
import InputField from "../UI/InputField";
import Buttons from "../UI/Buttons";
import { MapPin } from "lucide-react";

const WeatherSearch = ({ onSearch, onLocationSearch, loading }) => {
  const [city, setCity] = useState("");
  const [gettingLocation, setGettingLocation] = useState(false);

  const handleSearch = () => {
    // e.preventDefault();
    console.log(city, "City");
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationSearch(position.coords.latitude, position.coords.longitude);
        setGettingLocation(false);
      },
      (error) => {
        alert("Unable to retrieve your location");
        setGettingLocation(false);
      }
    );
  };

  return (
    <div className="weather-search-container">
      <div className="weather-search-heading">
        <span>Weather</span>
        <span className="gradient-text">Forecast</span>
      </div>
      <div className="weather-search-description">
        <p>
          Get real-time weather updates and forecasts for any city around the
          world
        </p>
      </div>
      <div className="weather-search-input">
        <InputField
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter City Name"
        />
        <Buttons onClick={() => handleSearch()} />
        <div
          className="weather-search-map-icon"
          onClick={() => {
            handleGetLocation();
          }}
        >
          <MapPin />{" "}
        </div>
      </div>
    </div>
  );
};

export default WeatherSearch;
