import { useSelector } from 'react-redux'
import { Link, Navigate } from 'react-router-dom'

export const Favorites = () => {
  const isLoggedIn = useSelector((state) => state.users.isLoggedIn)
  const currentUser = useSelector((state) => state.users.currentUser)
  const recipes = useSelector((state) => state.recipes.recipes)

  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }

  const favoriteRecipes = recipes.filter((recipe) =>
    currentUser.favoriteRecipes.includes(recipe.id)
  )

  return (
    <div>
      <h2 className="section-title">המועדפים שלי</h2>

      {favoriteRecipes.length === 0 && (
        <p className="empty-state">עדיין לא הוספת מתכונים למועדפים</p>
      )}

      <div className="recipes-grid">
        {favoriteRecipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <div className="card-image">
              <img src={'/images/' + recipe.image} alt={recipe.name} />
            </div>

            <div className="card-body">
              <h3>{recipe.name}</h3>
              <div className="card-meta">
                <span>⏱ {recipe.prepTime} דקות</span>
                {recipe.difficulty && <span>דרגת קושי: {recipe.difficulty}</span>}
              </div>
              <Link to={'/recipe/' + recipe.id} className="details-link">
                לפרטים נוספים ←
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites