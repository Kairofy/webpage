import {
  useMemo,
  useState,
  type ComponentProps,
} from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AUTH_INPUT_CLASS, AUTH_PRIMARY_BUTTON_CLASS } from '../../lib/authFormStyles'
import { getProblemMessage } from '@/shared/lib/api/errors'
import { useRegister } from '../../hooks/useRegister'
import { OtpVerificationForm } from './OtpVerificationForm'

type RegisterWizardProps = {
  onSwitchToLogin: () => void
}

type RegisterData = {
  email: string
  password: string
  nickname: string
}

const TOTAL_STEPS = 2

const initialData: RegisterData = {
  email: '',
  password: '',
  nickname: '',
}

export const RegisterWizard = ({ onSwitchToLogin }: RegisterWizardProps) => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<RegisterData>(initialData)
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterData, string>>>({})
  const register = useRegister()

  const progressWidth = useMemo(() => `${(step / TOTAL_STEPS) * 100}%`, [step])

  const validateField = (name: keyof RegisterData, value: string) => {
    if (name === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Correo electrónico no válido'
    }
    if (name === 'password') {
      return value.length >= 8 ? '' : 'La contraseña debe tener al menos 8 caracteres'
    }
    if (name === 'nickname') {
      return value.trim().length > 0 ? '' : 'El nombre de usuario es obligatorio'
    }
    return ''
  }

  const updateField = <K extends keyof RegisterData>(
    key: K,
    value: RegisterData[K],
  ) => {
    setData((current) => ({ ...current, [key]: value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
  }

  const onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = (event) => {
    event.preventDefault()

    const newErrors: Partial<Record<keyof RegisterData, string>> = {
      email: validateField('email', data.email),
      password: validateField('password', data.password),
      nickname: validateField('nickname', data.nickname),
    }

    if (Object.values(newErrors).some(error => error !== '')) {
      setErrors(newErrors)
      return
    }

    register.mutate({
      email: data.email,
      password: data.password,
      nickname: data.nickname,
    }, {
      onSuccess: () => {
        setStep(2)
      }
    })
  }

  if (step === 2) {
    return (
      <div>
        <div className="mb-10">
          <div className="h-1 w-full overflow-hidden rounded-full bg-auth-border-muted/60">
            <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: '100%', backgroundColor: 'rgb(233, 30, 99)' }} />
          </div>
        </div>
        <OtpVerificationForm onSuccess={() => void navigate({ to: '/dashboard' })} onBack={() => setStep(1)} />
      </div>
    )
  }

  return (
    <div>
      <div className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <p className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.2em]" style={{ color: 'rgb(233, 30, 99)' }}>
            Paso {step} de {TOTAL_STEPS}
          </p>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-auth-border-muted/60">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: progressWidth, backgroundColor: 'rgb(233, 30, 99)' }}
          />
        </div>
      </div>

      <header className="mb-10 text-center">
        <h2 className="m-0 font-garamond font-bold text-4xl leading-tight text-auth-text-main sm:text-5xl">
          Configuración de Cuenta
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-auth-text-soft sm:text-base">
          Crea tu cuenta para comenzar a explorar.
        </p>
      </header>

      {register.error && (
        <div className="mb-8 p-5 rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm">
          {getProblemMessage(register.error, 'Error al registrar')}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-7" noValidate>
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft" htmlFor="register-nickname">
              Nombre de Usuario
            </label>
            <input
              id="register-nickname"
              type="text"
              required
              value={data.nickname}
              onChange={(event) => updateField('nickname', event.target.value)}
              placeholder="@ejemplo"
              className={`${AUTH_INPUT_CLASS} ${errors.nickname ? 'border-red-400 focus:border-red-500' : ''}`}
            />
            {errors.nickname && <p className="px-1 text-[0.65rem] text-red-500">{errors.nickname}</p>}
          </div>

          <div className="space-y-2">
            <label className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft" htmlFor="register-email">
              Correo Electronico
            </label>
            <input
              id="register-email"
              type="email"
              required
              value={data.email}
              onChange={(event) => updateField('email', event.target.value)}
              placeholder="nombre@ejemplo.com"
              className={`${AUTH_INPUT_CLASS} ${errors.email ? 'border-red-400 focus:border-red-500' : ''}`}
            />
            {errors.email && <p className="px-1 text-[0.65rem] text-red-500">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <label className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft" htmlFor="register-password">
              Contrasena
            </label>
            <input
              id="register-password"
              type="password"
              required
              value={data.password}
              onChange={(event) => updateField('password', event.target.value)}
              placeholder="••••••••"
              className={`${AUTH_INPUT_CLASS} ${errors.password ? 'border-red-400 focus:border-red-500' : ''}`}
            />
            {errors.password && <p className="px-1 text-[0.65rem] text-red-500">{errors.password}</p>}
          </div>
        </div>

        <button type="submit" disabled={register.isPending} className={AUTH_PRIMARY_BUTTON_CLASS}>
          {register.isPending ? 'Cargando...' : 'Continuar'}
        </button>
      </form>

      <footer className="mt-8 text-center text-xs text-auth-text-soft">
        ¿Ya tienes una cuenta?
        <button type="button" onClick={onSwitchToLogin} className="ml-1.5 font-semibold text-auth-primary hover:text-auth-primary-strong">
          Iniciar sesion
        </button>
      </footer>
    </div>
  )
}
