import React from "react";
import { Search, Loader2 } from "lucide-react";
import "./InputField.css";

const InputField = ({ value, onChange ,placeholder ,}) => {
  return (
    <div className="weather-input">
      <Search className="search-icon" />
      <input placeholder={placeholder} value={value} onChange={onChange} />
    </div>
  );
};

export default InputField;
