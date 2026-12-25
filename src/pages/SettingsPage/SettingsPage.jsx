import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { Navigate, useNavigate } from 'react-router'
import styles from './SettingsPage.module.css'

export default function SettingsPage() {
  const navigate = useNavigate()
  const { user, setUser } = useContext(AuthContext)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  if (user === undefined) {
    return <p>Loading...</p>
  }

  if (!user) {
    return <Navigate to="/sign-in" replace />
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  // Отправка

  async function onSubmit(data) {
    const token = localStorage.getItem('token')
    if (!token) {
      handleLogout()
      return
    }

    try {
      const response = await fetch('https://realworld.habsida.net/api/user', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          user: {
            username: data.username,
            email: data.email,
            bio: data.bio,
            image: data.image,
            password: data.password || undefined,
          },
        }),
      })

      if (response.status === 401) {
        if (localStorage.getItem('token') === token) {
          handleLogout()
        }
        return
      }

      const result = await response.json()
      if (localStorage.getItem('token') !== token) {
        return
      }

      if (!response.ok) {
        const message = result.errors?.body?.[0] ?? ''
        // Логин
        if (message.includes('users.username')) {
          setError('username', {
            type: 'server',
            message: 'Username is already taken',
          })
          // Почта
        } else if (message.includes('users.email')) {
          setError('email', {
            type: 'server',
            message: 'Email is already taken',
          })
          // Сервер
        } else {
          let hasError = false
          for (const field in data) {
            if (result.errors?.[field]) {
              setError(field, {
                type: 'server',
                message: String(result.errors[field]),
              })
              hasError = true
            }
          }
          if (!hasError) {
            setError('root', {
              type: 'server',
              message: 'Could not save settings',
            })
          }
        }
        return
      }

      if (result.user.token) {
        localStorage.setItem('token', result.user.token)
      }
      setUser(result.user)
      navigate('/')
    } catch {
      setError('root', {
        type: 'network',
        message: 'Could not save settings. Please try again.',
      })
    }
  }

  return (
    <section className={styles.page}>
      <h1>Your Settings</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        {/* Логин */}
        <input
          placeholder="Username"
          type="text"
          id="username"
          defaultValue={user.username}
          disabled={isSubmitting}
          aria-invalid={!!errors.username}
          {...register('username', {
            setValueAs: (value) => value.trim(),
            required: 'Username is required',
          })}
        />
        {errors.username && <p>{errors.username.message}</p>}
        {/* Email */}
        <input
          placeholder="Email Address"
          type="email"
          id="email"
          defaultValue={user.email}
          disabled={isSubmitting}
          aria-invalid={!!errors.email}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        {/* О себе */}
        <textarea
          placeholder="Input your bio"
          id="bio"
          defaultValue={user.bio ?? ''}
          disabled={isSubmitting}
          {...register('bio')}
        />
        {errors.bio && <p>{errors.bio.message}</p>}
        {/* Аватар */}
        <input
          placeholder="Avatar image (URL)"
          type="url"
          id="image"
          defaultValue={user.image ?? ''}
          disabled={isSubmitting}
          aria-invalid={!!errors.image}
          {...register('image', {
            validate: (value) =>
              !value || (/^https?:\/\//i.test(value) && URL.canParse(value)) || 'Invalid URL',
          })}
        />
        {errors.image && <p>{errors.image.message}</p>}
        {/* Пароль */}
        <input
          placeholder="New password"
          type="password"
          id="password"
          autoComplete="new-password"
          disabled={isSubmitting}
          aria-invalid={!!errors.password}
          {...register('password', {
            minLength: {
              value: 6,
              message: 'Minimum 6 characters',
            },
            maxLength: {
              value: 40,
              message: 'Maximum 40 characters',
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        {errors.root && <p role="alert">{errors.root.message}</p>}
        <button type="submit" disabled={isSubmitting} className={styles.save}>
          {isSubmitting ? 'Saving...' : 'Update Settings'}
        </button>
      </form>
      <button className={styles.logout} onClick={handleLogout} disabled={isSubmitting}>
        Or click here to logout
      </button>
    </section>
  )
}
