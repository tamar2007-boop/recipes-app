import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export const RecipeDetails = () => {
  const { id } = useParams()
  const recipes = useSelector((state) => state.recipes.recipes)
  const users = useSelector((state) => state.users.users)

  const recipe = recipes.find((r) => r.id === id)
  if (!recipe) {
    return (
      <div className="not-found">
        <h2>המתכון לא נמצא</h2>
        <Link to="/">חזרה לכל המתכונים</Link>
      </div>
    )
  }

  const author = users.find((u) => u.id === recipe.userId)

  return (
    <div className="recipe-details">
      <Link to="/" className="back-link">→ חזרה לכל המתכונים</Link>

      <div className="details-header">
        <img src={'/images/' + recipe.image} alt={recipe.name} />

        <div className="details-intro">
          <span className="category-tag">{recipe.category}</span>
          <h1>{recipe.name}</h1>
          {recipe.description && <p className="description">{recipe.description}</p>}
          {author && <p className="author">מאת <strong>{author.userName}</strong></p>}

          <div className="details-stats">
            <div className="stat">
              <span className="stat-label">זמן הכנה</span>
              <span className="stat-value">{recipe.prepTime} דק׳</span>
            </div>
            <div className="stat">
              <span className="stat-label">כמות</span>
              <span className="stat-value">{recipe.servings}</span>
            </div>
            {recipe.difficulty && (
              <div className="stat">
                <span className="stat-label">דרגת קושי</span>
                <span className="stat-value">{recipe.difficulty}/10</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="details-content">
        <section className="details-section">
          <h3>רכיבים</h3>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient.name}>
                <span className="amount">{ingredient.amount}</span>
                <span>{ingredient.name}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="details-section">
          <h3>אופן ההכנה</h3>
          <p className="instructions">{recipe.instructions}</p>
        </section>
      </div>
    </div>
  )
}

export default RecipeDetails
