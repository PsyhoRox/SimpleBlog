import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router'
import styles from './SignInPage.module.css'

export default function SignInPage() {
  const navigate = useNavigate()
  const { setUser } = useContext(AuthContext)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  async function onSubmit(data) {
    try {
      const response = await fetch('https://realworld.habsida.net/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user: {
            email: data.email,
            password: data.password,
          },
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        const message = result.errors?.body?.[0]
        setError('root', {
          type: 'server',
          message:
            message === 'Invalid credentials'
              ? 'Incorrect email or password'
              : 'Login failed. Please try again.',
        })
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
      <h1>Sign In</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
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

        <input
          placeholder="Password"
          type="password"
          id="password"
          {...register('password', {
            required: 'Password is required',
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
        {errors.root && <p>{errors.root.message}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Loading...' : 'Login'}
        </button>
      </form>
    </section>
  )
}
