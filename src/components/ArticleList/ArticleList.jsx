import ArticleCard from '../ArticleCard/ArticleCard'
import styles from './ArticleList.module.css'

export default function ArticleList({ articles }) {
  return (
    // Список статей
    <div className={styles.list}>
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </div>
  )
}
