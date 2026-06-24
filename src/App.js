import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const [recipes, setRecipes] = useState([
    {
      id: 1,
      name: "Biryani",
      ingredients: "Rice, Chicken, Spices",
      category: "Non-Veg",
      steps: "Cook rice, cook chicken, mix with spices and serve."
    },
    {
      id: 2,
      name: "Dosa",
      ingredients: "Rice Batter, Potato Masala",
      category: "Veg",
      steps: "Prepare batter, pour on tawa, add masala and serve."
    },
    {
      id: 3,
      name: "Pizza",
      ingredients: "Flour, Cheese, Vegetables",
      category: "Veg",
      steps: "Prepare base, add toppings, bake and serve."
    }
  ]);

  const [newRecipe, setNewRecipe] = useState("");
  const [newIngredients, setNewIngredients] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newSteps, setNewSteps] = useState("");

  useEffect(() => {
    const savedRecipes = localStorage.getItem("recipes");
    if (savedRecipes) {
      setRecipes(JSON.parse(savedRecipes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = () => {
    if (
      newRecipe.trim() &&
      newIngredients.trim() &&
      newCategory.trim() &&
      newSteps.trim()
    ) {
      const recipe = {
        id: Date.now(),
        name: newRecipe,
        ingredients: newIngredients,
        category: newCategory,
        steps: newSteps
      };

      setRecipes([...recipes, recipe]);

      setNewRecipe("");
      setNewIngredients("");
      setNewCategory("");
      setNewSteps("");
    }
  };

  const deleteRecipe = (id) => {
    setRecipes(recipes.filter((recipe) => recipe.id !== id));
  };

  const addFavorite = (recipeName) => {
    if (!favorites.includes(recipeName)) {
      setFavorites([...favorites, recipeName]);
    }
  };

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "dark app" : "app"}>
      {/* Navbar */}
      <nav className="navbar">
        <h1>🍴 Food Recipes</h1>

        <ul className="nav-links">
          <li>Home</li>
          <li>Recipes</li>
          <li>Favorites</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to Food Recipes Website</h2>
        <p>
          Discover delicious recipes, save favorites and create your own recipes.
        </p>

        <button onClick={() => setDarkMode(!darkMode)}>
          🌙 Toggle Dark Mode
        </button>
      </section>

      {/* Search */}
      <section className="search-section">
        <h2>Search Recipe</h2>

        <input
          type="text"
          placeholder="Search your recipe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      {/* Add Recipe */}
      <section className="form-section">
        <h2>Add New Recipe</h2>

        <input
          type="text"
          placeholder="Recipe Name"
          value={newRecipe}
          onChange={(e) => setNewRecipe(e.target.value)}
        />

        <input
          type="text"
          placeholder="Ingredients"
          value={newIngredients}
          onChange={(e) => setNewIngredients(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Preparation Steps"
          value={newSteps}
          onChange={(e) => setNewSteps(e.target.value)}
        />

        <button onClick={addRecipe}>Add Recipe</button>
      </section>

      {/* Favorites */}
      <section className="favorites">
        <h2>❤️ Favorite Recipes</h2>

        {favorites.length === 0 ? (
          <p>No favorite recipes yet.</p>
        ) : (
          <ul>
            {favorites.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Recipe Cards */}
      <section className="recipes-container">
        {filteredRecipes.map((recipe) => (
          <div className="card" key={recipe.id}>
            <h2>{recipe.name}</h2>

            <p>
              <strong>Ingredients:</strong> {recipe.ingredients}
            </p>

            <p>
              <strong>Category:</strong> {recipe.category}
            </p>

            <p>
              <strong>Steps:</strong> {recipe.steps}
            </p>

            <button onClick={() => addFavorite(recipe.name)}>
              ❤️ Favorite
            </button>

            <button onClick={() => deleteRecipe(recipe.id)}>
              Delete
            </button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Food Recipes Website | Built with React</p>
      </footer>
    </div>
  );
}

export default App;