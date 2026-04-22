import {
  useMemo,
  useState,
  useEffect,
  useCallback,
  type ChangeEvent,
  type ComponentProps,
} from 'react'
import { AUTH_INPUT_CLASS, AUTH_PRIMARY_BUTTON_CLASS } from './authFormStyles'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

type RegisterWizardProps = {
  onSwitchToLogin: () => void
}

type RegisterData = {
  email: string
  password: string
  nickname: string
  otp: string[]
}

const TOTAL_STEPS = 2
const INITIAL_TIMER = 600 // 10 minutes in seconds

const initialData: RegisterData = {
  email: '',
  password: '',
  nickname: '',
  otp: ['', '', '', '', '', ''],
}

export const RegisterWizard = ({ onSwitchToLogin }: RegisterWizardProps) => {
  const { register, verifyOtp, resendOtp } = useAuth()
  const navigate = useNavigate()
  
  const [step, setStep] = useState(1)
  const [data, setData] = useState<RegisterData>(initialData)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [timer, setTimer] = useState(INITIAL_TIMER)

  // Timer logic for Step 2
  useEffect(() => {
    let interval: number | undefined
    if (step === 2 && timer > 0) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [step, timer])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progressWidth = useMemo(() => `${(step / TOTAL_STEPS) * 100}%`, [step])

  const stepCopy = useMemo(() => {
    if (step === 1) {
      return {
        title: 'Crea tu Cuenta',
        subtitle: 'Ingresa tus datos basicos para comenzar.',
      }
    }
    return {
      title: 'Verificacion de Correo',
      subtitle: `Hemos enviado un codigo de seguridad a ${data.email}. Expira en ${formatTime(timer)}`,
    }
  }, [step, data.email, timer])

  const updateField = <K extends keyof RegisterData>(
    key: K,
    value: RegisterData[K],
  ) => {
    setData((current) => ({ ...current, [key]: value }))
  }

  const handleOtpChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value.replace(/\D/g, '').slice(-1)

    setData((current) => {
      const next = [...current.otp]
      next[index] = nextValue
      return { ...current, otp: next }
    })

    if (nextValue && event.target.nextElementSibling instanceof HTMLInputElement) {
      event.target.nextElementSibling.focus()
    }

    // Auto-submit if all digits are filled
    const nextOtp = [...data.otp]
    nextOtp[index] = nextValue
    if (nextOtp.every(digit => digit !== '') && nextOtp.length === 6) {
      // Usar setTimeout para permitir que el estado se actualice o pasar los datos directamente
      const otpString = nextOtp.join('')
      handleVerify(otpString)
    }
  }

  const handleVerify = async (otpString: string) => {
    setError(null)
    setIsLoading(true)
    try {
      await verifyOtp({ otp: otpString })
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Error al verificar código')
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    try {
      setIsLoading(true)
      setError(null)
      await resendOtp()
      setTimer(INITIAL_TIMER)
    } catch (err: any) {
      setError(err.message || 'Error al reenviar el código')
    } finally {
      setIsLoading(false)
    }
  }

  const onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = async (event) => {
    event.preventDefault()
    setError(null)
    setIsLoading(true)

    try {
      if (step === 1) {
        await register({
          email: data.email,
          password: data.password,
          nickname: data.nickname,
        })
        setStep(2)
        setTimer(INITIAL_TIMER)
      } else {
        const otpString = data.otp.join('')
        if (otpString.length < 6) {
          throw new Error('Por favor ingresa el código completo')
        }
        await verifyOtp({ otp: otpString })
        navigate('/dashboard')
      }
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <p className="m-0 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-auth-secondary">
            Paso {step} de {TOTAL_STEPS}
          </p>
          {step > 1 && (
            <button
              type="button"
              disabled={isLoading}
              className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-auth-text-soft transition-colors hover:text-auth-primary disabled:opacity-50"
              onClick={() => setStep(1)}
            >
              Volver
            </button>
          )}
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-auth-border-muted/60">
          <div
            className="h-full rounded-full bg-auth-secondary-fixed transition-all duration-700 ease-out"
            style={{ width: progressWidth }}
          />
        </div>
      </div>

      <header className="mb-10 text-center">
        <h2 className="m-0 font-display text-4xl italic leading-tight text-auth-text-main sm:text-5xl">
          {stepCopy.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-auth-text-soft sm:text-base">
          {stepCopy.subtitle}
        </p>
      </header>

      {error && (
        <div className="mb-6 rounded-lg bg-red-500/10 p-3 text-center text-sm text-red-500">
          {error}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-7" noValidate>
        {step === 1 && (
          <div className="space-y-5">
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
                className={AUTH_INPUT_CLASS}
                disabled={isLoading}
              />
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
                className={AUTH_INPUT_CLASS}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="register-nickname"
              >
                Nickname
              </label>
              <input
                id="register-nickname"
                type="text"
                required
                maxLength={30}
                value={data.nickname}
                onChange={(event) => updateField('nickname', event.target.value)}
                placeholder="Ej. juanito123"
                className={AUTH_INPUT_CLASS}
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="mx-auto flex max-w-sm justify-between gap-2 sm:gap-4">
              {data.otp.map((digit, index) => (
                <input
                  key={index}
                  value={digit}
                  maxLength={1}
                  inputMode="numeric"
                  onChange={(event) => handleOtpChange(index, event)}
                  className="h-16 w-12 border-0 border-b border-auth-text-muted bg-transparent text-center text-2xl font-semibold text-auth-text-main placeholder:text-auth-text-muted focus:border-b-2 focus:border-auth-text-main focus:outline-none"
                  placeholder="•"
                  disabled={isLoading}
                />
              ))}
            </div>

            <p className="text-center text-sm text-auth-text-soft">
              No recibiste el codigo?
              <button
                type="button"
                onClick={handleResend}
                disabled={isLoading || timer > 540} // Bloquear por 1 minuto después de enviar
                className="ml-1.5 bg-transparent p-0 font-semibold text-auth-secondary transition-colors hover:text-auth-primary disabled:opacity-50"
              >
                {timer > 540 ? `Espera ${timer - 540}s` : 'Reenviar ahora'}
              </button>
            </p>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className={`${AUTH_PRIMARY_BUTTON_CLASS} flex items-center justify-center`}
          >
            {isLoading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-white"></div>
            ) : (
              step === TOTAL_STEPS ? 'Verificar' : 'Continuar'
            )}
          </button>
        </div>
      </form>

      <footer className="mt-8 text-center text-xs text-auth-text-soft">
        Ya tienes una cuenta?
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
