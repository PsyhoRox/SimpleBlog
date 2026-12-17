import styles from './Pagination.module.css'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  //Количество кнопок
  const startPage = Math.max(1, currentPage - 3)
  const endPage = Math.min(totalPages, startPage + 6)
  //Пагинация
  const pages = Array.from({ length: endPage - startPage + 1 }, (_, index) => index + startPage)
  return (
    <nav className={styles.pagination}>
      {pages.map((page) => (
        <button key={page} onClick={() => onPageChange(page)} disabled={page === currentPage}>
          {page}{' '}
        </button>
      ))}
    </nav>
  )
}
