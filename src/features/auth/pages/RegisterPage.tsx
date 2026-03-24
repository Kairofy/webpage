import { useNavigate } from 'react-router'
import { RegisterWizard } from '../components/RegisterWizard'
import { AuthPageShell } from '../layouts/AuthLayout'

export const RegisterPage = () => {
  const navigate = useNavigate()

  return (
    <AuthPageShell titleId="register-title" titleText="Registro">
      <RegisterWizard onSwitchToLogin={() => navigate('/login')} />
    </AuthPageShell>
  )
}
