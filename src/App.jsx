import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import { Routes, Route } from 'react-router'
import ArticlePage from './pages/ArticlePage/ArticlePage'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<HomePage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          {/* <Route path="*" element={<NotFound/>} /> */}
        </Routes>
      </main>
    </>
  )
}
