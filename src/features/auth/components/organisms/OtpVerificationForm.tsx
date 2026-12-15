import { useState, type ChangeEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { getProblemMessage } from '@/shared/lib/api/errors'
import { AUTH_PRIMARY_BUTTON_CLASS } from '../../lib/authFormStyles'
import { useVerifyOtp, useResendOtp } from '../../hooks/useRegister'

type OtpVerificationFormProps = {
  onSuccess?: () => void
  onBack?: () => void
}

export const OtpVerificationForm = ({ onSuccess, onBack }: OtpVerificationFormProps) => {
  const navigate = useNavigate()
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  
  const verifyOtp = useVerifyOtp()
  const resendOtp = useResendOtp()

  const handleCodeChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value.replace(/\D/g, '').slice(-1)
    const newOtp = [...otp]
    newOtp[index] = nextValue
    setOtp(newOtp)

    if (nextValue && event.target.nextElementSibling instanceof HTMLInputElement) {
      event.target.nextElementSibling.focus()
    }
  }

  const handleResend = () => {
    resendOtp.mutate(undefined, {
      onSuccess: () => alert('Código reenviado con éxito'),
      onError: (err) => alert(getProblemMessage(err, 'Error al reenviar'))
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const code = otp.join('')
    if (code.length < 6) return

    verifyOtp.mutate({ otp: code }, {
      onSuccess: () => {
        localStorage.setItem('is_authenticated', 'true')
        if (onSuccess) onSuccess()
        else void navigate({ to: '/dashboard' })
      }
    })
  }

  const error = verifyOtp.error || resendOtp.error

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h2 className="font-garamond font-bold text-4xl text-auth-text-main">Verifica tu cuenta</h2>
        <p className="mt-4 text-sm text-auth-text-soft">Ingresa el código de 6 dígitos enviado a tu correo.</p>
      </header>

      {error && (
        <div className="rounded-lg bg-red-50 p-3 text-center text-xs text-red-600 border border-red-100">
          {getProblemMessage(error, 'Error en la verificación')}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex justify-center gap-2 sm:gap-4">
          {otp.map((digit, i) => (
            <input
              key={i}
              value={digit}
              maxLength={1}
              inputMode="numeric"
              onChange={(e) => handleCodeChange(i, e)}
              className="h-14 w-10 border-b-2 border-auth-text-muted bg-transparent text-center text-2xl font-bold text-auth-text-main focus:border-auth-primary focus:outline-none"
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={verifyOtp.isPending}
          className={AUTH_PRIMARY_BUTTON_CLASS}
        >
          {verifyOtp.isPending ? 'Verificando...' : 'Confirmar Código'}
        </button>
      </form>

      <div className="text-center space-y-4">
        <p className="text-sm text-auth-text-soft">
          ¿No lo recibiste?{' '}
          <button onClick={handleResend} className="font-bold text-auth-primary hover:underline">
            Reenviar ahora
          </button>
        </p>
        {onBack && (
          <button onClick={onBack} className="text-xs uppercase tracking-widest text-auth-text-muted hover:text-auth-text-main">
            Volver al login
          </button>
        )}
      </div>
    </div>
  )
}
