import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router'
import styles from './SignUpPage.module.css'

export default function SignUpPage() {
  const navigate = useNavigate()
  const { setUser } = useContext(AuthContext)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  // Отправка

  async function onSubmit(data) {
    try {
      const response = await fetch('https://realworld.habsida.net/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: {
            username: data.username,
            email: data.email,
            password: data.password,
          },
        }),
      })

      const result = await response.json()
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
          setError('root', {
            type: 'server',
            message: 'Registration failed. Please try again.',
          })
        }
        return
      }

      localStorage.setItem('token', result.user.token)
      setUser(result.user)
      navigate('/')
    } catch {
      setError('root', {
        type: 'network',
        message: 'Network error. Please try again.',
      })
    }
  }

  return (
    <section className={styles.page}>
      <h1>Sign Up</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        {/* Логин */}
        <input
          placeholder="Username"
          type="text"
          id="username"
          {...register('username', {
            required: 'Username is required',
            minLength: {
              value: 3,
              message: 'Minimum 3 characters',
            },
            maxLength: {
              value: 20,
              message: 'Maximum 20 characters',
            },
            pattern: {
              value: /^[a-zA-Z0-9_]+$/,
              message: 'Only English letters without spaces are allowed',
            },
          })}
        />
        {errors.username && <p>{errors.username.message}</p>}
        {/* Email */}
        <input
          placeholder="Email"
          type="email"
          id="email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
        {/* Пароль */}
        <input
          placeholder="Password"
          type="password"
          id="password"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Minimum 6 characters',
            },
            maxLength: {
              value: 40,
              message: 'Maximum 40 characters',
            },
            // pattern: {
            //   value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            //   message: 'Only English letters without spaces are allowed',
            // },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        {/* Повтор пароля */}
        <input
          placeholder="Repeat password"
          type="password"
          id="repeatPassword"
          {...register('repeatPassword', {
            required: 'Repeat password is required',
            validate: (value, formValues) =>
              value === formValues.password || 'Passwords do not match',
          })}
        />
        {errors.repeatPassword && <p>{errors.repeatPassword.message}</p>}
        <label>
          <input
            type="checkbox"
            id="agreement"
            {...register('agreement', {
              required: 'Confirm your agreement',
            })}
          />
          I agree to the processing of my personal information
        </label>
        {errors.agreement && <p>{errors.agreement.message}</p>}
        {errors.root && <p>{errors.root.message}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Loading...' : 'Create'}
        </button>
      </form>
    </section>
  )
}
