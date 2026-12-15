import { useNavigate } from '@tanstack/react-router'
import { RegisterWizard } from '../components/RegisterWizard'
import { AuthPageShell } from '../layouts/AuthLayout'

export const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <AuthPageShell titleId="register-title" titleText="Registro">
      <RegisterWizard onSwitchToLogin={() => void navigate({ to: '/login' })} />
    </AuthPageShell>
  )
}
