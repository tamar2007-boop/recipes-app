import { addFavorite } from '../redux/usersSlice'
import { useSelector, useDispatch } from 'react-redux'
import { deleteRecipe } from '../redux/recipesSlice'
import { Link } from 'react-router-dom'

export const Home = () => {
  const recipes = useSelector((state) => state.recipes.recipes)
  const isLoggedIn = useSelector((state) => state.users.isLoggedIn)
  const currentUser = useSelector((state) => state.users.currentUser)
  const isAdmin = useSelector((state) => state.users.isAdmin)
  const dispatch = useDispatch()

  return (
    <div>
      <section className="hero">
        <h1>מתכונים ביתיים, באהבה</h1>
        <p>אוסף מתכונים טעימים ופשוטים לכל יום ולכל אירוע</p>
      </section>

      <h2 className="section-title">כל המתכונים</h2>

      <div className="recipes-grid">
        {recipes.map((recipe) => (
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

              {isLoggedIn && (
                <div className="card-actions">
                  {currentUser.favoriteRecipes.includes(recipe.id)
                    ? <span className="fav-done">♥ במועדפים</span>
                    : <button className="btn-fav" onClick={() => dispatch(addFavorite(recipe.id))}>♡ הוספה למועדפים</button>}

                  {(isAdmin || recipe.userId === currentUser.id) && (
                    <button className="btn-delete" onClick={() => dispatch(deleteRecipe(recipe.id))}>מחיקה</button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
