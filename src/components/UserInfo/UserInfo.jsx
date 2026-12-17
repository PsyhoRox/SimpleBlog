import styles from './UserInfo.module.css'
export default function UserInfo({ username, image, date }) {
  return (
    <div className={styles.userInfo}>
      <img src={image} alt={username} />
      <span>{username}</span>
      <time>{date}</time>
    </div>
  )
}
