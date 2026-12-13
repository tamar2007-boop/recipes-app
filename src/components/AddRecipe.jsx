import { useState } from 'react'
import { useSelector, useDispatch} from 'react-redux'
import { Navigate , useNavigate} from 'react-router-dom'
import AddIngredient from './AddIngredient'
import { addRecipe } from '../redux/recipesSlice'

const images = ['cake.jpg', 'pizza.jpg', 'salad.jpg', 'muffins.jpg', 'schnitzel.jpg',
  'soup.jpg', 'shakshuka.jpg', 'pasta.jpg', 'cookies.jpg', 'meatballs.jpg']


export const AddRecipe=()=>{
const isLoggedIn = useSelector((state) => state.users.isLoggedIn)

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(images[0])
  const [servings, setServings] = useState('')
  const [prepTime, setPrepTime] = useState('')
  const [category, setCategory] = useState('חלבי')
  const [difficulty, setDifficulty] = useState('')
  const [instructions, setInstructions] = useState('')
  const [ingredients, setIngredients] = useState([{ name: '', amount: '' }])
  const [error, setError] = useState('')

  const addIngredient = () => {
    setIngredients([...ingredients, { name: '', amount: '' }])
  }

  const updateIngredient = (index, newIngredient) => {
    const updated = [...ingredients]
    updated[index] = newIngredient
    setIngredients(updated)
  }

   const currentUser = useSelector((state) => state.users.currentUser)
   const dispatch = useDispatch()
   const navigate = useNavigate()


   const handleSubmit = (e) => {
     e.preventDefault()
     const validIngredients = ingredients
       .filter((ingredient) => ingredient.name !== '')
       .map((ingredient) => ({ name: ingredient.name, amount: Number(ingredient.amount) }))
     if (validIngredients.length === 0) {
       setError('יש להוסיף לפחות רכיב אחד')
         return
}
         const newRecipe = {
      id: 'r' + Date.now(),
      name: name,
      image: image,
      servings: servings,
      prepTime: Number(prepTime),
      category: category,
      ingredients: validIngredients,
      instructions: instructions,
      userId: currentUser.id,
    }

    if (description !== '') {
      newRecipe.description = description
    }
    if (difficulty !== '') {
      newRecipe.difficulty = Number(difficulty)
    }

    dispatch(addRecipe(newRecipe))
    navigate('/')
}

  
  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }
 return (
     <div className="form-page">
      <form className="form-card wide" onSubmit={handleSubmit}>
         <h2>הוספת מתכון</h2>

         <label>
           שם המתכון
           <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
         </label>

         <label>
           תיאור <span className="form-hint">(לא חובה)</span>
           <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
         </label>

         <div className="form-row">
           <label>
             תמונה
             <select value={image} onChange={(e) => setImage(e.target.value)}>
               {images.map((img) => (
                 <option key={img} value={img}>{img}</option>
               ))}
             </select>
           </label>

           <label>
             בשרי / חלבי / פרווה
             <select value={category} onChange={(e) => setCategory(e.target.value)}>
               <option value="בשרי">בשרי</option>
               <option value="חלבי">חלבי</option>
               <option value="פרווה">פרווה</option>
             </select>
           </label>
         </div>

         <div className="form-row">
           <label>
             כמות מנות
             <input type="text" value={servings} onChange={(e) => setServings(e.target.value)} placeholder="למשל: 8 מנות" required />
           </label>

           <label>
             זמן הכנה (בדקות)
             <input type="number" min="1" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} required />
           </label>
         </div>

         <label>
           דרגת קושי <span className="form-hint">(1–10, לא חובה)</span>
           <input type="number" min="1" max="10" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} />
         </label>

         <div className="ingredients-box">
           <h3>רכיבים</h3>
           {ingredients.map((ingredient, index) => (
             <AddIngredient
               key={index}
               ingredient={ingredient}
               index={index}
               onUpdate={updateIngredient}
             />
           ))}
           <button type="button" className="btn-secondary" onClick={addIngredient}>
             + רכיב נוסף
           </button>
         </div>
           
         <label>
           הוראות הכנה
           <textarea value={instructions} onChange={(e) => setInstructions(e.target.value)} required />
         </label>

        {error && <p className="form-error">{error}</p>}

         <button type="submit" className="btn-primary">שמירת המתכון</button>
       </form>
     </div>
   )
 }

 export default AddRecipe