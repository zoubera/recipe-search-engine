import React from 'react';

// We pass in the 'recipe' object and an 'onClick' function as props
const RecipeCard = ({ recipe, onClick }) => {
  
  // Spoonacular summaries come with HTML tags. This helper strips them out for a clean display.
  const cleanSummary = recipe.summary ? recipe.summary.replace(/<[^>]*>?/gm, '') : 'No description available.';

  return (
    // We attach the onClick prop to the card so the whole card is clickable
    <div className="recipe-card" onClick={onClick} style={styles.card}>
      <img src={recipe.image} alt={recipe.title} style={styles.image} />
      <div style={styles.content}>
        <h3>{recipe.title}</h3>
        <p><strong>Cooking Time:</strong> {recipe.readyInMinutes} mins</p>
        <p style={styles.description}>
          {cleanSummary.substring(0, 100)}... {/* Show only the first 100 characters */}
        </p>
      </div>
    </div>
  );
};

// Some basic inline styles to make it look like a card right away!
const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    cursor: 'pointer',
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
    display: 'flex',
    flexDirection: 'column'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  content: {
    padding: '15px'
  },
  description: {
    fontSize: '0.9em',
    color: '#555'
  }
};

export default RecipeCard;