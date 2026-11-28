import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import styles from './Login.module.css'

function Login() {
  const { login } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const normalizedUsername = username.trim()

    if (!normalizedUsername && !password.trim()) {
      setError('Enter your username and password to continue.')
      return
    }
    if (!normalizedUsername) {
      setError('Please enter your username.')
      return
    }
    if (!password.trim()) {
      setError('Please enter your password.')
      return
    }

    login(normalizedUsername)
    navigate('/posts', { replace: true })
  }

  return (
    <section className={styles.loginPage}>
      <div className={styles.card}>
        <p className={styles.eyebrow}>Welcome back</p>
        <h1>Come on in.</h1>
        <p className={styles.description}>
          Sign in to explore the latest field notes and join the conversation.
        </p>
        {location.state?.from?.pathname === '/posts' && (
          <p className={styles.returnMessage}>
            Please log in to read the blog and leave a comment.
          </p>
        )}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            aria-invalid={Boolean(error && !username.trim())}
            aria-describedby={error ? 'login-error' : undefined}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(error && !password.trim())}
            aria-describedby={error ? 'login-error' : undefined}
          />

          {error && (
            <p className={styles.error} id="login-error" role="alert">
              {error}
            </p>
          )}

          <button className={styles.submitButton} type="submit">
            Login
          </button>
        </form>

        <p className={styles.demoNotice}>
          <strong>Demo login:</strong> use any non-empty username and password.
          This educational example does not verify identities and is not secure
          for real accounts.
        </p>
        <Link className={styles.backLink} to="/">
          ← Back to home
        </Link>
      </div>
    </section>
  )
}

export default Login
