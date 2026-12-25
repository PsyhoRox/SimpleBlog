import Banner from '../../components/Banner/Banner'
import { useState, useEffect } from 'react'
import Pagination from '../../components/Pagination/Pagination'
import PopularTags from '../../components/PopularTags/PopularTags'
import ArticleList from '../../components/ArticleList/ArticleList'

export default function HomePage() {
  const limit = 3

  //Статьи
  const [articles, setArticles] = useState([])

  //Загрузка
  const [loading, setLoading] = useState(true)

  // Ошибка
  const [error, setError] = useState('')

  // Страницы
  const [currentPage, setCurrentPage] = useState(1)
  const [articlesCount, setArticlesCount] = useState(0)

  const totalPages = Math.ceil(articlesCount / limit)
  const offset = (currentPage - 1) * limit

  // Принимаем Api для статей
  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://realworld.habsida.net/api/articles?limit=${limit}&offset=${offset}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (response.ok === false) {
          throw new Error()
        } else {
          return response.json()
        }
      })
      .then((data) => {
        setArticles(data.articles)
        setArticlesCount(data.articlesCount)
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setError('Failed to load articles')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })
    return () => {
      controller.abort()
    }
  }, [offset])

  //Переключение страниц
  function handlePageChange(page) {
    setLoading(true)
    setError('')
    setCurrentPage(page)
  }

  return (
    <>
      <Banner />
      <PopularTags />
      {loading ? <p>Loading...</p> : error ? <p>{error}</p> : <ArticleList articles={articles} />}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  )
}
