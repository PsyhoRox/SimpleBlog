import styles from './ArticleCard.module.css'
import UserInfo from '../UserInfo/UserInfo'
import LikeButton from '../LikeButton/LikeButton'
import Tag from '../Tag/Tag'
import { Link } from 'react-router'

export default function ArticleCard({ article }) {
  return (
    <article className={styles.card}>
      <header>
        <UserInfo
          username={article.author.username}
          image={article.author.image}
          date={article.createdAt}
        />
        <LikeButton favoritesCount={article.favoritesCount} />
      </header>
      <Link to={`/articles/${article.slug}`}>
        <h2>{article.title}</h2>
      </Link>
      <p>{article.description}</p>
      <footer>
        {article.tagList.map((tag) => (
          <Tag key={tag} name={tag} />
        ))}
      </footer>
    </article>
  )
}
