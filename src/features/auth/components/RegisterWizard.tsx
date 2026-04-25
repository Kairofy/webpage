import {
  useMemo,
  useState,
  type ChangeEvent,
  type ComponentProps,
} from 'react'
import { AUTH_INPUT_CLASS, AUTH_PRIMARY_BUTTON_CLASS } from './authFormStyles'
import { useRegister } from '../hooks/useRegister'

type RegisterWizardProps = {
  onSwitchToLogin: () => void
}

type RegisterData = {
  email: string
  password: string
  nickname: string
  verificationCode: string[]
}

const TOTAL_STEPS = 2

const initialData: RegisterData = {
  email: '',
  password: '',
  nickname: '',
  verificationCode: ['', '', '', '', '', ''],
}

export const RegisterWizard = ({ onSwitchToLogin }: RegisterWizardProps) => {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<RegisterData>(initialData)
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterData, string>>>({})
  const register = useRegister()

  const progressWidth = useMemo(() => `${(step / TOTAL_STEPS) * 100}%`, [step])

  const stepCopy = useMemo(() => {
    if (step === 1) {
      return {
        title: 'Configuración de Cuenta',
        subtitle: 'Crea tu cuenta para comenzar a explorar.',
      }
    }

    return {
      title: 'Verificación de Identidad',
      subtitle:
        'Hemos enviado un código de seguridad de 6 dígitos a tu correo electrónico.',
    }
  }, [step])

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

  const handleCodeChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value.replace(/\D/g, '').slice(-1)

    setData((current) => {
      const next = [...current.verificationCode]
      next[index] = nextValue
      return { ...current, verificationCode: next }
    })

    if (nextValue && event.target.nextElementSibling instanceof HTMLInputElement) {
      event.target.nextElementSibling.focus()
    }
  }

  const nextStep = () => setStep((current) => Math.min(TOTAL_STEPS, current + 1))

  const onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = (event) => {
    event.preventDefault()

    if (step === 1) {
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
          nextStep()
        }
      })
      return
    }

    // Final step (Verification)
    onSwitchToLogin()
  }

  const errorDetails = useMemo(() => {
    if (!register.error) return null

    const status = register.error.status
    
    if (status === 422) {
      return {
        type: 'validation',
        title: 'Datos Inválidos',
        message: 'Los datos proporcionados no son válidos. Por favor, revísalos.'
      }
    }

    if (status === 500 || status === 502 || status === 503 || status === 504) {
      return {
        type: 'system',
        title: 'Error del Sistema',
        message: 'Estamos experimentando dificultades técnicas en nuestros servidores. Por favor, espera unos minutos e inténtalo de nuevo.'
      }
    }

    return {
      type: 'unexpected',
      title: 'Error Inesperado',
      message: 'Ha ocurrido un problema al procesar tu solicitud.'
    }
  }, [register.error])

  return (
    <div>
      <div className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <p className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.2em]" style={{ color: 'rgb(233, 30, 99)' }}>
            Paso {step} de {TOTAL_STEPS}
          </p>
          {step > 1 && (
            <button
              type="button"
              className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-auth-text-soft transition-colors hover:text-auth-primary"
              onClick={() => setStep((current) => Math.max(1, current - 1))}
            >
              Volver
            </button>
          )}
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
          {stepCopy.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-auth-text-soft sm:text-base">
          {stepCopy.subtitle}
        </p>
      </header>

      {errorDetails && (
        <div className="mb-8 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex gap-4 rounded-xl border border-red-200/50 bg-red-50/50 p-5 backdrop-blur-sm">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <div className="space-y-1">
              <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.15em] text-red-700">
                {errorDetails.title}
              </h3>
              <p className="text-sm leading-relaxed text-red-900/80">
                {errorDetails.message}
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-7" noValidate>
        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-2">
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="register-nickname"
              >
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
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="register-email"
              >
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
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="register-password"
              >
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
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="mx-auto flex max-w-sm justify-between gap-2 sm:gap-4">
              {data.verificationCode.map((digit, index) => (
                <input
                  key={index}
                  value={digit}
                  maxLength={1}
                  inputMode="numeric"
                  onChange={(event) => handleCodeChange(index, event)}
                  className="h-16 w-12 border-0 border-b border-auth-text-muted bg-transparent text-center text-2xl font-semibold text-auth-text-main placeholder:text-auth-text-muted focus:border-b-2 focus:border-auth-text-main focus:outline-none"
                  placeholder="•"
                />
              ))}
            </div>

            <p className="text-center text-sm text-auth-text-soft">
              ¿No recibiste el código?
              <button
                type="button"
                className="ml-1.5 bg-transparent p-0 font-semibold text-auth-secondary transition-colors hover:text-auth-primary"
              >
                Reenviar ahora
              </button>
            </p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={register.isPending}
            className={AUTH_PRIMARY_BUTTON_CLASS}
          >
            {register.isPending ? 'Cargando...' : step === TOTAL_STEPS ? 'Verificar' : 'Continuar'}
          </button>
        </div>
      </form>

      <footer className="mt-8 text-center text-xs text-auth-text-soft">
        ¿Ya tienes una cuenta?
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="ml-1.5 bg-transparent p-0 font-semibold text-auth-primary transition-colors hover:text-auth-primary-strong"
        >
          Iniciar sesion
        </button>
      </footer>
    </div>
  )
}
