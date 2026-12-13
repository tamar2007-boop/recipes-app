import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../redux/usersSlice'

export const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const users = useSelector((state) => state.users.users)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const user = users.find((u) => u.email === email)

    if (!user) {
      navigate('/register')
      return
    }

    if (user.password !== password) {
      setError('הסיסמה שגויה')
      return
    }

    dispatch(login(user))
    navigate('/')
  }

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>כניסה</h2>

        <label>
          אימייל
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>

        <label>
          סיסמה
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="btn-primary">התחברות</button>

        <p className="form-footer">
          אין לך חשבון? <Link to="/register">צור אותו עכשיו</Link>
        </p>
      </form>
    </div>
  )
}

export default Login