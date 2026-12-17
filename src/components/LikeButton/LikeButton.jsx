import styles from './LikeButton.module.css'

export default function LikeButton({ favoritesCount }) {
  return (
    <button className={styles.likeButton} disabled>
      <span>♥</span> {favoritesCount}
    </button>
  )
}
