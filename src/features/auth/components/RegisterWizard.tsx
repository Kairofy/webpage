import {
  useMemo,
  useState,
  type ChangeEvent,
  type ComponentProps,
} from 'react'
import { AUTH_INPUT_CLASS, AUTH_PRIMARY_BUTTON_CLASS } from './authFormStyles'

type RegisterWizardProps = {
  onSwitchToLogin: () => void
}

type RegisterData = {
  email: string
  password: string
  firstName: string
  lastName: string
  birthDate: string
  city: string
  country: string
  manizalesResident: boolean
  verificationCode: string[]
}

const TOTAL_STEPS = 4

const initialData: RegisterData = {
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  birthDate: '',
  city: '',
  country: 'co',
  manizalesResident: false,
  verificationCode: ['', '', '', '', '', ''],
}

export const RegisterWizard = ({ onSwitchToLogin }: RegisterWizardProps) => {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<RegisterData>(initialData)

  const progressWidth = useMemo(() => `${(step / TOTAL_STEPS) * 100}%`, [step])

  const stepCopy = useMemo(() => {
    if (step === 1) {
      return {
        title: 'Configuracion de Cuenta',
      }
    }

    if (step === 2) {
      return {
        title: 'Informacion Personal',
        subtitle:
          'Cuentanos un poco sobre ti para personalizar tu experiencia en nuestra plataforma.',
      }
    }

    if (step === 3) {
      return {
        title: 'Ubicacion',
        subtitle: 'Queremos acercarte a experiencias relevantes segun tu contexto.',
      }
    }

    return {
      title: 'Verificacion de Identidad',
      subtitle:
        'Hemos enviado un codigo de seguridad de 6 digitos a tu dispositivo registrado.',
    }
  }, [step])

  const updateField = <K extends keyof RegisterData>(
    key: K,
    value: RegisterData[K],
  ) => {
    setData((current) => ({ ...current, [key]: value }))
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

    if (step < TOTAL_STEPS) {
      nextStep()
      return
    }

    onSwitchToLogin()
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
              className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-auth-text-soft transition-colors hover:text-auth-primary"
              onClick={() => setStep((current) => Math.max(1, current - 1))}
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
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                  htmlFor="first-name"
                >
                  Nombre
                </label>
                <input
                  id="first-name"
                  type="text"
                  value={data.firstName}
                  onChange={(event) => updateField('firstName', event.target.value)}
                  placeholder="Ej. Juan"
                  className={AUTH_INPUT_CLASS}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                  htmlFor="last-name"
                >
                  Apellido
                </label>
                <input
                  id="last-name"
                  type="text"
                  value={data.lastName}
                  onChange={(event) => updateField('lastName', event.target.value)}
                  placeholder="Ej. Perez"
                  className={AUTH_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="birth-date"
              >
                Fecha de Nacimiento
              </label>
              <input
                id="birth-date"
                type="date"
                value={data.birthDate}
                onChange={(event) => updateField('birthDate', event.target.value)}
                className={AUTH_INPUT_CLASS}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="city"
              >
                Ciudad de Residencia
              </label>
              <input
                id="city"
                type="text"
                value={data.city}
                onChange={(event) => updateField('city', event.target.value)}
                placeholder="Ej. Manizales"
                className={AUTH_INPUT_CLASS}
              />
            </div>

            <div className="space-y-2">
              <label
                className="block px-1 text-[0.62rem] font-semibold uppercase tracking-[0.17em] text-auth-text-soft"
                htmlFor="country"
              >
                Pais
              </label>
              <select
                id="country"
                value={data.country}
                onChange={(event) => updateField('country', event.target.value)}
                className={AUTH_INPUT_CLASS}
              >
                <option value="co">Colombia</option>
                <option value="es">Espana</option>
                <option value="mx">Mexico</option>
                <option value="ar">Argentina</option>
              </select>
            </div>

            <label className="flex items-center justify-between gap-4 py-1.5">
              <span className="text-sm text-auth-text-soft sm:text-base">
                Eres residente de Manizales?
              </span>
              <input
                type="checkbox"
                checked={data.manizalesResident}
                onChange={(event) =>
                  updateField('manizalesResident', event.target.checked)
                }
                className="size-5 rounded border-auth-text-soft accent-auth-primary"
              />
            </label>
          </div>
        )}

        {step === 4 && (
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
              No recibiste el codigo?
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
            className={AUTH_PRIMARY_BUTTON_CLASS}
          >
            {step === TOTAL_STEPS ? 'Verificar' : 'Continuar'}
          </button>

          {step === 2 && (
            <p className="mt-5 text-center">
              <button
                type="button"
                className="text-[0.67rem] font-medium uppercase tracking-[0.17em] text-auth-secondary transition-colors hover:text-auth-primary"
                onClick={nextStep}
              >
                Prefiero hacerlo mas tarde
              </button>
            </p>
          )}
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