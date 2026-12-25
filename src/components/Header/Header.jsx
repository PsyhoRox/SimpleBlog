import { Link } from 'react-router'
import styles from './Header.module.css'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

export default function Header() {
  const { user } = useContext(AuthContext)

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
          {user && (
            <>
              <li>
                <Link to="/settings">Settings</Link>
              </li>
              <li>
                <Link to="/profile">
                  {user.image && <img src={user.image} alt="" />}
                  {user.username}
                </Link>
              </li>
            </>
          )}
          {user === null && (
            <>
              <li>
                <Link to="/sign-in">Sign in</Link>
              </li>
              <li>
                <Link to="/sign-up">Sign up</Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  )
}
