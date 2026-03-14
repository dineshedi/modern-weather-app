import React from "react";
import { Search, Loader2 } from "lucide-react";

const Buttons = ({ onClick }) => {
  return (
    <div className="weather-buttons" onClick={onClick}>
      <Search />
      Search
    </div>
  );
};

export default Buttons;
