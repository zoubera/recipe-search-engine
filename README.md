#  Recipe Search Engine

A dynamic, front-end React application that allows users to search for recipes based on the ingredients they have on hand. Built with Vite and powered by the Spoonacular API, this project was created to demonstrate API integration, state management, and conditional rendering in React.

##  Features

* **Ingredient-Based Search:** Users can input multiple ingredients separated by commas to find matching recipes.
* **Dietary Filtering:** Includes a dropdown filter to easily refine searches by dietary restrictions (e.g., Vegan, Vegetarian, Gluten-Free).
* **Responsive Recipe Grid:** Displays fetched recipes in a clean, visually appealing grid format, showing the recipe name, image, and cooking time.
* **Detailed Recipe View:** Users can click on any recipe card to view a detailed page featuring the full list of ingredients and step-by-step cooking instructions.

## Technologies Used

* **Framework:** [React](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
* **Language:** JavaScript (JSX)
* **Styling:** CSS
* **API:** [Spoonacular Recipe API](https://spoonacular.com/food-api)

##  Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

You will need to have Node.js and npm installed on your machine. You will also need a free API key from Spoonacular.

1. Go to [Spoonacular's API website](https://spoonacular.com/food-api) and sign up for a free developer account.
2. Navigate to your dashboard and copy your API Key.

### Installation

1. Clone the repository:
   ```bash
   git clone [Insert Your GitHub Repo URL Here]

2. Navigate into the project directory:
    cd recipe-app

3. Install the required dependencies:
    npm install

4. Open the src/App.jsx file and locate the API_KEY variable inside the fetchRecipes function. Replace 'YOUR_API_KEY_HERE' with your      actual Spoonacular API key.
    const API_KEY = 'Enter_Your_Key_Here';

5. Running the Application
    To start the local Vite development server, run:
    npm run dev


6. Open the provided local URL (usually http://localhost:5173) in your browser to view the app!

Project Structure
App.jsx: The main container managing state and API fetch logic.

SearchBar.jsx: Handles user input for ingredients and dietary filters.

RecipeList.jsx: Maps over the fetched data to render the grid of cards.

RecipeCard.jsx: Displays the high-level summary for an individual recipe.

RecipeDetail.jsx: Conditionally renders the full ingredients list and instructions.