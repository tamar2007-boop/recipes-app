import { Routes, Route } from 'react-router-dom'
import Menu from './components/Menu'
import Home from './components/Home'
import Login from './components/Login'
import AddRecipe from './components/AddRecipe'
import RecipeDetails from './components/RecipeDetails'
import Register from './components/Register'
import Favorites from './components/Favorites'


function App() {
  
  return (
    <div>
      <Menu />
      <main className="page">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add-recipe" element={<AddRecipe />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
        <Route path="/register" element={<Register />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
        </main>
    </div>
  )
}

export default App