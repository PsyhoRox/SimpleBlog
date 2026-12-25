import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import { Routes, Route } from 'react-router'
import ArticlePage from './pages/ArticlePage/ArticlePage'
import SignUpPage from './pages/SignUpPage/SignUpPage'
import SignInPage from './pages/SignInPage/SignInPage'
import { useEffect, useState } from 'react'
import { AuthContext } from './context/AuthContext'
import SettingsPage from './pages/SettingsPage/SettingsPage'
import ProfilePage from './pages/ProfilePage/ProfilePage'

export default function App() {
  // Пока проверяем токен, user будет undefined
  const [user, setUser] = useState(() => (localStorage.getItem('token') ? undefined : null))

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      return
    }

    const controller = new AbortController()
    fetch('https://realworld.habsida.net/api/user', {
      headers: {
        Authorization: `Token ${token}`,
      },
      signal: controller.signal,
    })
      .then((response) => {
        if (response.status === 401) {
          localStorage.removeItem('token')
        }
        if (!response.ok) throw new Error()
        return response.json()
      })
      .then((data) => setUser(data.user))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setUser(null)
        }
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<HomePage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          {/* <Route path="*" element={<NotFound/>} /> */}
        </Routes>
      </main>
    </AuthContext.Provider>
  )
}
