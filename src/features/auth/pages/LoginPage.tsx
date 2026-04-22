import { useNavigate } from 'react-router'
import { AuthPageShell } from '../layouts/AuthLayout'
import { LoginForm } from '../components/LoginForm'

export const LoginPage = () => {
  const navigate = useNavigate()

  return (
    <AuthPageShell titleId="login-title" titleText="Iniciar sesion">
      <div className="mb-7">
        <h2
          className="font-display text-[2rem] font-semibold leading-none tracking-[-0.02em] sm:text-[2.6rem]"
        >
          Inicia sesion
        </h2>
        <p className="mt-1.5 font-display text-base italic text-auth-text-muted">
          Bienvenido de vuelta a Manizales.
        </p>
      </div>
      <LoginForm
        onSwitchToRegister={() => navigate('/register')}
        onLoginSuccess={() => navigate('/dashboard')}
      />
    </AuthPageShell>
  )
}
