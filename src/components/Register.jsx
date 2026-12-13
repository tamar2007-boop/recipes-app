import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { addUser, login } from '../redux/usersSlice'

export const Register = () => {
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const users = useSelector((state) => state.users.users)
  const dispatch = useDispatch()
  const navigate = useNavigate()


  const handleSubmit = (e) => {
    e.preventDefault()

    const exists = users.find((u) => u.email === email)
    if (exists) {
      setError('כבר קיים משתמש עם האימייל הזה')
      return
    }

    const newUser = {
      id: 'u' + Date.now(),
      userName: userName,
      email: email,
      password: password,
      favoriteRecipes: [],
      isAdmin: false,
     }

      dispatch(addUser(newUser))
    dispatch(login(newUser))
    navigate('/')
}
 return (
    <div className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>הרשמה</h2>

        <label>
          שם משתמש
          <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} required />
        </label>

        <label>
          אימייל
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          סיסמה
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary">הרשמה</button>

        <p className="form-footer">
          כבר יש לך חשבון? <Link to="/login">להתחברות</Link>
        </p>
      </form>
    </div>
  )
}

export default Register