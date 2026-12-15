import { useNavigate } from '@tanstack/react-router'
import { RegisterWizard } from '../components/organisms/RegisterWizard'
import { AuthPageShell } from '../templates/AuthTemplate'

export const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <AuthPageShell titleId="register-title" titleText="Registro">
      <RegisterWizard onSwitchToLogin={() => void navigate({ to: '/login' })} />
    </AuthPageShell>
  )
}
