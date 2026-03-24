import type { ComponentProps } from 'react'
import { SocialButtons } from './SocialButtons'
import {
  AUTH_INPUT_CLASS,
  AUTH_MUTED_TEXT_LINK_CLASS,
  AUTH_PRIMARY_BUTTON_CLASS,
} from './authFormStyles'

type LoginFormProps = {
  onSwitchToRegister: () => void
  onLoginSuccess: () => void
}

export const LoginForm = ({
  onSwitchToRegister,
  onLoginSuccess,
}: LoginFormProps) => {
  const handleSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = (
    event,
  ) => {
    event.preventDefault()
    onLoginSuccess()
  }

  return (
    <form className="grid gap-[1.35rem]" onSubmit={handleSubmit} noValidate>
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
      <button className={AUTH_PRIMARY_BUTTON_CLASS} type="submit">
        Continuar
      </button>
      <SocialButtons />
      <p className="pt-2 text-center text-[0.92rem] text-auth-text-muted">
        No tienes cuenta?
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
