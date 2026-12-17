import { Link } from 'react-router'
import styles from './Header.module.css'

export default function Header() {
  return (
    // Шапка сайта
    <header className={styles.header}>
      <Link className={styles.brand} to="/">
        Realworld Blog
      </Link>
      {/* Навигация */}
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/sign-in">Sign in</Link>
          </li>
          <li>
            <Link to="/sign-up">Sign up</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
