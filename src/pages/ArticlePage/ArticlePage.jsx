import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Markdown from 'react-markdown'
import styles from './ArticlePage.module.css'
import Tag from '../../components/Tag/Tag'
import UserInfo from '../../components/UserInfo/UserInfo'
import LikeButton from '../../components/LikeButton/LikeButton'

export default function ArticlePage() {
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { slug } = useParams()
  useEffect(() => {
    fetch(`https://realworld.habsida.net/api/articles/${slug}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error()
        } else {
          return response.json()
        }
      })
      .then((data) => {
        setArticle(data.article)
      })
      .catch(() => {
        setError('Failed to load article')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [slug])
  if (loading) {
    return <p>Loading...</p>
  }
  if (error) {
    return <p>{error}</p>
  }
  return (
    //Статья
    <article className={styles.article}>
      <header>
        <h1>{article.title}</h1>
        <UserInfo
          username={article.author.username}
          image={article.author.image}
          date={article.createdAt}
        />
      </header>
      <section>
        <Markdown>{article.body}</Markdown>
        {article.tagList.map((tag) => (
          <Tag key={tag} name={tag} />
        ))}
      </section>
      <footer>
        <UserInfo
          username={article.author.username}
          image={article.author.image}
          date={article.createdAt}
        />
        <LikeButton favoritesCount={article.favoritesCount} />
      </footer>
    </article>
  )
}
