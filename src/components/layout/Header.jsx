import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import styles from './Header.module.css'

function Header() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className={styles.header} id="home">
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <img src="/logo.svg" alt="" width="40" height="40" />
          <span>Balcony Field Notes</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className={styles.nav}>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/posts">Explore Blog</NavLink></li>
            <li><a href="/#about">About</a></li>
            {isAuthenticated ? (
              <>
                <li className={styles.greeting}>Hi, {user.username}</li>
                <li>
                  <button className={styles.logoutButton} type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li><NavLink className={styles.loginLink} to="/login">Login</NavLink></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
