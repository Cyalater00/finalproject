import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import styles from './Home.module.css'

function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A little more green, wherever you live</p>
          <h1>Good things grow in small places.</h1>
          <p className={styles.description}>
            Balcony Field Notes is a friendly corner for small-space gardeners:
            honest lessons, useful ideas, and the joy of growing something of your own.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} to="/posts">
              Explore Blog <span aria-hidden="true">→</span>
            </Link>
            {!isAuthenticated && (
              <Link className={styles.secondaryButton} to="/login">
                Login
              </Link>
            )}
          </div>
          <p className={styles.note}>
            Practical growing notes for sunny windowsills and tiny balconies.
          </p>
        </div>

        <div className={styles.art}>
          <img src="/logo.svg" alt="" />
          <p>GROW WHERE YOU ARE</p>
          <strong>Start with what you have.</strong>
        </div>
      </div>

      <div className={styles.intro} id="about">
        <p className={styles.eyebrow}>Rooted in real life</p>
        <h2>Small spaces. Seasonal stories.</h2>
        <p>
          From first seedlings to the occasional overwatered herb, these notes
          celebrate learning as you go. Pull up a chair, find an idea to try, and
          share what is growing at your place.
        </p>
      </div>
    </section>
  )
}

export default Home
