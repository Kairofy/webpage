import type { ReactNode } from 'react'

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
)

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const XIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z" />
  </svg>
)

type SocialButton = {
  name: 'Google' | 'Facebook' | 'X'
  className: string
  iconClassName?: string
  icon: ReactNode
}

const SOCIAL_BUTTONS: SocialButton[] = [
  {
    name: 'Google',
    className:
      'grid size-12 place-items-center rounded-full border border-auth-border-muted bg-white transition-colors hover:border-[#bdb7b0] hover:bg-[#f7f7f7]',
    icon: <GoogleIcon />,
  },
  {
    name: 'Facebook',
    className:
      'grid size-12 place-items-center rounded-full border border-auth-border-muted bg-white text-[#1877f2] transition-colors hover:border-[#1877f2] hover:bg-[#1877f2] hover:text-white',
    icon: <FacebookIcon />,
  },
  {
    name: 'X',
    className:
      'grid size-12 place-items-center rounded-full border border-auth-border-muted bg-white text-auth-text-main transition-colors hover:border-black hover:bg-black hover:text-white',
    icon: <XIcon />,
  },
]

export const SocialButtons = () => {
  return (
    <div className="mt-1" aria-label="Opciones de inicio de sesion social">
      <div className="flex items-center gap-3.5" aria-hidden="true">
        <span className="h-px flex-1 bg-auth-border-muted" />
        <p className="m-0 text-[0.58rem] font-medium uppercase tracking-[0.21em] text-auth-text-muted">
          O inicia sesion con
        </p>
        <span className="h-px flex-1 bg-auth-border-muted" />
      </div>

      <div className="mt-4.5 flex justify-center gap-4">
        {SOCIAL_BUTTONS.map((button) => (
          <button
            key={button.name}
            className={button.className}
            type="button"
            aria-label={`Continuar con ${button.name}`}
          >
            <span className="size-5 [&>svg]:size-5">{button.icon}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
