import type { PropsWithChildren } from 'react'
import manizalesBackground from '../../../assets/manizales_background.jpg'

const AUTH_BACKGROUND_IMAGE = manizalesBackground

type AuthPageShellProps = PropsWithChildren<{
  titleId: string
  titleText: string
}>

export const AuthPageShell = ({
  titleId,
  titleText,
  children,
}: AuthPageShellProps) => {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden px-5 py-8">
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-110 bg-cover bg-center bg-no-repeat blur-xl"
        style={{ backgroundImage: `url(${AUTH_BACKGROUND_IMAGE})` }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/65" />

      <section
        className="relative z-10 w-full max-w-176 rounded-2xl border border-white/35 bg-auth-surface/90 p-7 text-auth-text-main shadow-auth-warm backdrop-blur-lg sm:p-10"
        aria-labelledby={titleId}
      >
        <header className="mb-7 flex items-center justify-between gap-3">
          <a
            className="inline-block font-display text-3xl font-bold text-auth-text-main no-underline"
            href="#"
            aria-label="Kairofy inicio"
          >
            Kairofy
          </a>

          <button
            type="button"
            className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-auth-text-soft transition-colors hover:text-auth-primary"
          >
            Ayuda
          </button>
        </header>

        <h1 id={titleId} className="sr-only">
          {titleText}
        </h1>

        {children}
      </section>

      <footer className="relative z-10 mt-2 flex items-center gap-8">
        <a
          href="#"
          className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-white/70 no-underline transition-colors hover:text-auth-primary"
        >
          Terminos
        </a>
        <a
          href="#"
          className="text-[0.62rem] font-medium uppercase tracking-[0.18em] text-white/70 no-underline transition-colors hover:text-auth-primary"
        >
          Privacidad
        </a>
      </footer>
    </main>
  )
}
