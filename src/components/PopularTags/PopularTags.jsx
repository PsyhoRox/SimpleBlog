import styles from './PopularTags.module.css'
import Tag from '../Tag/Tag'

export default function PopularTags() {
  const tags = ['one', 'something', 'chinese', 'english', 'french']
  return (
    // Популярные теги
    <section className={styles.popularTags}>
      <h2>Popular tags</h2>
      {tags.map((tag) => (
        <Tag key={tag} name={tag} />
      ))}
    </section>
  )
}
