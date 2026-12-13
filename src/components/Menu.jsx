import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../redux/usersSlice'

export const Menu = () => {
  const currentUser = useSelector((state) => state.users.currentUser)
  const isLoggedIn = useSelector((state) => state.users.isLoggedIn)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <header className="site-header">
      <nav className="menu">
        <Link to="/" className="logo">
          המטבח <span>שלי</span>
        </Link>

        <div className="menu-links">
          <NavLink to="/" end>דף הבית</NavLink>
          {isLoggedIn && <NavLink to="/add-recipe">הוספת מתכון</NavLink>}
          {isLoggedIn && <NavLink to="/favorites">המועדפים שלי</NavLink>}
          {isLoggedIn
            ? <button className="logout-btn" onClick={handleLogout}>התנתקות</button>
            : <NavLink to="/login">כניסה</NavLink>}
        </div>

        {isLoggedIn && <span className="greeting">שלום, {currentUser.userName}</span>}
      </nav>
    </header>
  )
}

export default Menu
