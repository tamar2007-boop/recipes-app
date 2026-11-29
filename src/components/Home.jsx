import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Home() {
  const recipes = useSelector((state) => state.recipy.recipes);

  return (
    <div>
      <h2>כל המתכונים</h2>

      <div className="recipes-list">
        {recipes.map((recipe) => (
          <Link to={`/recipe/${recipe.id}`} key={recipe.id} className="recipe-card">
            <img src={recipe.image} alt={recipe.name} />
            <h3>{recipe.name}</h3>
            <p>רמה: {recipe.level}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;