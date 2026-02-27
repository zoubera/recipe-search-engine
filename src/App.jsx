import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';

// We will import these once we build them in the next steps!
// import SearchBar from './components/SearchBar';
// import RecipeList from './components/RecipeList';
// import RecipeDetail from './components/RecipeDetail';

function App() {
  // --- 1. STATE VARIABLES ---
  // Store what the user types (e.g., "chicken, broccoli")
  const [ingredients, setIngredients] = useState('');
  // Store the selected dietary restriction (e.g., "vegan")
  const [dietaryFilter, setDietaryFilter] = useState('');
  // Store the array of recipes we get back from the API
  const [recipes, setRecipes] = useState([]);
  // Store a single recipe if the user clicks on it for more details
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  // Track if the app is currently fetching data (to show a loading message)
  const [isLoading, setIsLoading] = useState(false);

  // --- 2. API FETCH FUNCTION ---
  const fetchRecipes = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you submit the search
    if (!ingredients) return; // Don't search if the input is empty

    setIsLoading(true);

    // IMPORTANT: Replace this string with your actual free Spoonacular API Key!
    const API_KEY = 'b2348a3e5d6141d3b0b2ece0087c101e'; 
    
    // We use the "complexSearch" endpoint. 
    // addRecipeInformation=true tells the API to give us cooking times and summaries too!
    let url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&includeIngredients=${ingredients}&addRecipeInformation=true&fillIngredients=true&number=12`;
    // If the user selected a diet filter, attach it to the URL
    if (dietaryFilter) {
      url += `&diet=${dietaryFilter}`;
    }

    try {
      // Go fetch the data from the URL
      const response = await fetch(url);
      // Convert the response into JSON format we can read
      const data = await response.json();
      // Save the results into our React state
      setRecipes(data.results);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      // Turn off the loading state whether the fetch succeeded or failed
      setIsLoading(false);
    }
  };

  // --- 3. WHAT RENDERS ON SCREEN ---
  return (
    <div className="app-container">
      <h1>Recipe Search Engine</h1>
      
      {/* Here is our newly connected SearchBar! */}
      <SearchBar 
        ingredients={ingredients}
        setIngredients={setIngredients}
        dietaryFilter={dietaryFilter}
        setDietaryFilter={setDietaryFilter}
        onSearch={fetchRecipes}
      />

      {isLoading && <p>Loading delicious recipes...</p>}

      {/* Conditional Rendering Logic: 
          If a recipe is selected, show the Detail view. 
          Otherwise, show the List view. */}
      
      {!selectedRecipe ? (
        <RecipeList recipes={recipes} onSelectRecipe={setSelectedRecipe} />
      ) : (
        <>
          <RecipeDetail recipe={selectedRecipe} onBack={() => setSelectedRecipe(null)} />
        </>
      )}
      

    </div>
  );
}

export default App;