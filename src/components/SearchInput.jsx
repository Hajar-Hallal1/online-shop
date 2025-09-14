import React, {useState} from "react";
import {FaSearch} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import products from "./allExistingProducts";

function SearchInput(){
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const navigate = useNavigate();

    const handleInput = (e) => {
      const value = e.target.value.toLowerCase();
      setQuery(value);

      if (!value) {
      setSuggestions([]);
      return;
      }

    const matches = products.filter(
      (p) =>
        p.name.toLowerCase().includes(value) ||
        p.category.toLowerCase().includes(value)
    );

    setSuggestions(matches);
  };

  const handleSuggestionClick = (page) => {
    navigate(page); 
    setQuery("");
    setSuggestions([]);
  };

  const handleEnter = (e) => {
    if (e.key === "Enter" && suggestions.length > 0) {
      navigate(suggestions[0].page);
      setQuery("");
      setSuggestions([]);
    }
  };

    return <div className="search-input">
       <FaSearch className="search-icon"/>
       <input type="search" value={query} onChange={handleInput} onKeyDown={handleEnter} className="search" placeholder=" Search..." spellCheck="false" aria-label="Search"></input>
       {suggestions.length > 0 && (
        <div className="suggestions">
          {suggestions.map((s) => (
            <div
              key={s.id}
              className="suggestion-item"
              onClick={() => handleSuggestionClick(s.page)}
            >
              {s.name} ({s.category})
            </div>
          ))}
        </div>
      )}
    </div>
}
export default SearchInput;