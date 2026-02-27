import React from 'react';

const RecipeDetail = ({ recipe, onBack }) => {
  // Spoonacular safely organizes instructions into an array called analyzedInstructions.
  // We check to make sure it exists before trying to map over it.
  const instructions = recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0
    ? recipe.analyzedInstructions[0].steps
    : [];

  // Because we added fillIngredients=true to the URL, we get this array!
  const ingredients = recipe.extendedIngredients || [];

  return (
    <div className="recipe-detail" style={styles.container}>
      {/* 1. The Back Button */}
      <button onClick={onBack} style={styles.backButton}>
        ← Back to Results
      </button>

      {/* 2. Header Info */}
      <h2>{recipe.title}</h2>
      <img src={recipe.image} alt={recipe.title} style={styles.image} />
      <p><strong>Cooking Time:</strong> {recipe.readyInMinutes} minutes</p>

      {/* 3. Ingredients and Instructions Grid */}
      <div style={styles.contentGrid}>
        
        <div className="ingredients">
          <h3>Ingredients</h3>
          {ingredients.length > 0 ? (
            <ul>
              {ingredients.map((ing, index) => (
                <li key={index}>{ing.original}</li>
              ))}
            </ul>
          ) : (
            <p>Ingredients list not available.</p>
          )}
        </div>

        <div className="instructions">
          <h3>Instructions</h3>
          {instructions.length > 0 ? (
            <ol>
              {instructions.map((step) => (
                <li key={step.number}>{step.step}</li>
              ))}
            </ol>
          ) : (
            <p>No instructions available for this recipe.</p>
          )}
        </div>

      </div>
    </div>
  );
};

// Basic styles to make it look clean and readable
const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'left'
  },
  backButton: {
    padding: '10px 15px',
    marginBottom: '20px',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  image: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'cover',
    borderRadius: '8px'
  },
  contentGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '20px'
  }
};

export default RecipeDetail;