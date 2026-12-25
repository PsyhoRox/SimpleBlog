import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Link, Navigate } from 'react-router'
import styles from './ProfilePage.module.css'

export default function ProfilePage() {
  const { user } = useContext(AuthContext)
  if (user === undefined) {
    return <p>Loading...</p>
  }

  if (!user) {
    return <Navigate to="/sign-in" replace />
  }
  return (
    <div className={styles.profile}>
      {user.image ? (
        <img src={user.image} alt="" />
      ) : (
        <span aria-hidden="true">{user.username[0]}</span>
      )}
      <h1>{user.username}</h1>
      {user.bio && <p>{user.bio}</p>}
      <Link to="/settings">Edit Profile</Link>
    </div>
  )
}
