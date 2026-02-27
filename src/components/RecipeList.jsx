import React from 'react';
import RecipeCard from './RecipeCard';

// We pass the list of recipes and the function to handle clicking a recipe
const RecipeList = ({ recipes, onSelectRecipe }) => {
  
  // If the API hasn't returned anything yet, or returned 0 results, show a friendly message
  if (!recipes || recipes.length === 0) {
    return <p>No recipes found. Try searching for some ingredients!</p>;
  }

  return (
    <div className="recipe-list" style={styles.grid}>
      {/* Loop over the recipes array and render a RecipeCard for each one */}
      {recipes.map((recipe) => (
        <RecipeCard 
          key={recipe.id} 
          recipe={recipe} 
          onClick={() => onSelectRecipe(recipe)} 
        />
      ))}
    </div>
  );
};

// A simple CSS grid setup to display the cards side-by-side
const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    padding: '20px',
    marginTop: '20px'
  }
};

export default RecipeList;