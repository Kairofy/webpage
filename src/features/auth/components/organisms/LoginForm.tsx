import { useState, useMemo, type ComponentProps } from 'react'
import { SocialButtons } from '../molecules/SocialButtons'
import {
  AUTH_INPUT_CLASS,
  AUTH_MUTED_TEXT_LINK_CLASS,
  AUTH_PRIMARY_BUTTON_CLASS,
} from '../../lib/authFormStyles'
import { useLogin } from '../../hooks/useLogin'

type LoginFormProps = {
  onSwitchToRegister: () => void
  onLoginSuccess: () => void
  onUnverified?: () => void
}

export const LoginForm = ({
  onSwitchToRegister,
  onLoginSuccess,
  onUnverified,
}: LoginFormProps) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({ email: '', password: '' })
  
  const login = useLogin()

  const validate = () => {
    const newErrors = { email: '', password: '' }
    let isValid = true

    if (!email) {
      newErrors.email = 'El correo es obligatorio'
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Correo no válido'
      isValid = false
    }

    if (!password) {
      newErrors.password = 'La contraseña es obligatoria'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = (
    event,
  ) => {
    event.preventDefault()
    
    if (!validate()) return

    login.mutate({ email, password }, {
      onSuccess: () => {
        onLoginSuccess()
      },
      onError: (err) => {
        if (err.status === 403 && onUnverified) {
          onUnverified()
        }
      }
    })
  }

  const globalError = useMemo(() => {
    if (!login.error) return null
    if (login.error.status === 401 || login.error.status === 404) {
      return 'Credenciales incorrectas'
    }
    if (login.error.status === 403) {
      return 'Redirigiendo a verificación...'
    }
    return 'Ocurrió un error al iniciar sesión'
  }, [login.error])

  return (
    <form className="grid gap-[1.35rem]" onSubmit={handleSubmit} noValidate>
      {globalError && (
        <div className="rounded-lg bg-red-50 p-3 text-center text-xs font-semibold text-red-600 border border-red-100 animate-in fade-in slide-in-from-top-1">
          {globalError}
        </div>
      )}

      <div className="space-y-1">
        <label className="sr-only" htmlFor="email">
          email
        </label>
        <input
          className={`${AUTH_INPUT_CLASS} ${errors.email ? 'border-red-400 focus:border-red-500' : ''}`}
          id="email"
          name="email"
          placeholder="Email"
          required
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (errors.email) setErrors(prev => ({ ...prev, email: '' }))
          }}
          autoComplete="email"
        />
        {errors.email && <p className="px-1 text-[0.65rem] text-red-500">{errors.email}</p>}
      </div>

      <div className="space-y-1">
        <label className="sr-only" htmlFor="password">
          Contraseña
        </label>
        <input
          className={`${AUTH_INPUT_CLASS} ${errors.password ? 'border-red-400 focus:border-red-500' : ''}`}
          id="password"
          name="password"
          placeholder="Contraseña"
          required
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (errors.password) setErrors(prev => ({ ...prev, password: '' }))
          }}
          autoComplete="current-password"
        />
        {errors.password && <p className="px-1 text-[0.65rem] text-red-500">{errors.password}</p>}
      </div>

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
          />
          Recordarme
        </label>

        <a
          className={AUTH_MUTED_TEXT_LINK_CLASS}
          href="#"
        >
          ¿Olvidaste tu contraseña?
        </a>
      </div>
      <button 
        className={AUTH_PRIMARY_BUTTON_CLASS} 
        type="submit"
        disabled={login.isPending}
      >
        {login.isPending ? 'Cargando...' : 'Continuar'}
      </button>
      <SocialButtons />
      <p className="pt-2 text-center text-[0.92rem] text-auth-text-muted">
        ¿No tienes cuenta?
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="ml-1.5 cursor-pointer border-0 bg-transparent p-0 font-semibold text-auth-text-main transition-colors hover:text-auth-primary"
        >
          Registrate
        </button>
      </p>
    </form>
  )
}
