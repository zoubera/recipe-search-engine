import React from 'react';

// We pass in our state variables and the fetch function as "props"
const SearchBar = ({ 
  ingredients, 
  setIngredients, 
  dietaryFilter, 
  setDietaryFilter, 
  onSearch 
}) => {
  return (
    // The form calls our onSearch function (which is fetchRecipes) when submitted
    <form className="search-bar" onSubmit={onSearch}>
      
      {/* 1. Ingredient Input */}
      <input 
        type="text" 
        className="ingredient-input"
        placeholder="Enter ingredients (e.g., chicken, rice, broccoli)" 
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        required
      />
      
      {/* 2. Dietary Restriction Dropdown */}
      <select 
        className="diet-select"
        value={dietaryFilter} 
        onChange={(e) => setDietaryFilter(e.target.value)}
      >
        <option value="">No Restrictions</option>
        <option value="vegan">Vegan</option>
        <option value="vegetarian">Vegetarian</option>
        <option value="gluten free">Gluten Free</option>
        <option value="ketogenic">Keto</option>
        <option value="paleo">Paleo</option>
      </select>

      {/* 3. Submit Button */}
      <button type="submit" className="search-btn">
        Find Recipes
      </button>
      
    </form>
  );
};

export default SearchBar;