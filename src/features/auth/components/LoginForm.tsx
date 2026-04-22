import { type FormEvent, useState } from 'react'
import { SocialButtons } from './SocialButtons'
import {
  AUTH_INPUT_CLASS,
  AUTH_MUTED_TEXT_LINK_CLASS,
  AUTH_PRIMARY_BUTTON_CLASS,
} from './authFormStyles'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

type LoginFormProps = {
  onSwitchToRegister: () => void
  onLoginSuccess: () => void
}

export const LoginForm = ({
  onSwitchToRegister,
  onLoginSuccess,
}: LoginFormProps) => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isPending, setIsPending] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage(null)
    setIsPending(true)

    const formData = new FormData(event.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
      setErrorMessage('Por favor, completa todos los campos')
      setIsPending(false)
      return
    }

    try {
      await login({ email, password })
      onLoginSuccess()
    } catch (error: any) {
      setErrorMessage(error.message || 'Error al iniciar sesión')
    } finally {
      setIsPending(false)
    }
  }

  return (
    <form className="grid gap-[1.35rem]" onSubmit={handleSubmit} noValidate>
      {errorMessage && (
        <div className="rounded bg-red-100 p-3 text-sm text-red-600 text-center">
          {errorMessage}
        </div>
      )}
      
      <label className="sr-only" htmlFor="email">
        email
      </label>
      <input
        className={AUTH_INPUT_CLASS}
        id="email"
        name="email"
        placeholder="Email"
        required
        type="email"
        autoComplete="email"
        disabled={isPending}
      />

      <label className="sr-only" htmlFor="password">
        Contraseña
      </label>
      <input
        className={AUTH_INPUT_CLASS}
        id="password"
        name="password"
        placeholder="Contraseña"
        required
        type="password"
        autoComplete="current-password"
        disabled={isPending}
      />

      <div className="mt-0.5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <label
          className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.13em] text-auth-text-muted"
          htmlFor="remember-me"
        >
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="size-4 accent-auth-primary"
            disabled={isPending}
          />
          Recordarme
        </label>

        <a
          className={AUTH_MUTED_TEXT_LINK_CLASS}
          href="#"
        >
          Olvidaste tu contrasena?
        </a>
      </div>
      <button 
        className={`${AUTH_PRIMARY_BUTTON_CLASS} flex items-center justify-center disabled:opacity-50`} 
        type="submit"
        disabled={isPending}
      >
        {isPending ? (
          <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div>
        ) : (
          'Continuar'
        )}
      </button>
      <SocialButtons />
      <p className="pt-2 text-center text-[0.92rem] text-auth-text-muted">
        No tienes cuenta?
        <button
          type="button"
          onClick={onSwitchToRegister}
          disabled={isPending}
          className="ml-1.5 cursor-pointer border-0 bg-transparent p-0 font-semibold text-auth-text-main transition-colors hover:text-auth-primary"
        >
          Registrate
        </button>
      </p>
    </form>
  )
}
