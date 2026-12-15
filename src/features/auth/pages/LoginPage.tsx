import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AuthPageShell } from '../templates/AuthTemplate'
import { LoginForm } from '../components/organisms/LoginForm'
import { OtpVerificationForm } from '../components/organisms/OtpVerificationForm'

export const LoginPage = () => {
  const navigate = useNavigate()
  const [needsVerification, setNeedsVerification] = useState(false)

  if (needsVerification) {
    return (
      <AuthPageShell titleId="verify-title" titleText="Verificación">
        <OtpVerificationForm 
          onSuccess={() => void navigate({ to: '/chat' })}
          onBack={() => setNeedsVerification(false)}
        />
      </AuthPageShell>
    )
  }

  return (
    <AuthPageShell titleId="login-title" titleText="Iniciar sesion">
      <div className="mb-10 text-center">
        <h2
          className="font-display text-[2rem] font-bold leading-none tracking-[-0.02em] sm:text-[2.6rem]"
        >
          Inicia sesión
        </h2>
        <p className="mt-2 font-display text-base italic text-auth-text-muted">
          Bienvenido de vuelta a Manizales.
        </p>
      </div>
      <LoginForm
        onSwitchToRegister={() => void navigate({ to: '/register' })}
        onLoginSuccess={() => void navigate({ to: '/chat' })}
        onUnverified={() => setNeedsVerification(true)}
      />
    </AuthPageShell>
  )
}
