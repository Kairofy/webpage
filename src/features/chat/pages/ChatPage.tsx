import { useMemo, useState } from 'react'
import { QuickPromptButton } from '../components/QuickPromptButton'

const quickPrompts = [
  { icon: 'coffee', label: 'Cafe' },
  { icon: 'account_balance', label: 'Arquitectura' },
  { icon: 'forest', label: 'Naturaleza' },
  { icon: 'restaurant', label: 'Gastronomia' },
]

const predefinedPrompts: Record<string, string[]> = {
  Cafe: [
    'Disename un recorrido de cafes de especialidad por El Cable en 3 horas.',
    'Quiero una ruta de cata de cafe con dos fincas cercanas a Manizales.',
    'Sugiereme un plan de cafe y postres artesanales para la tarde.',
  ],
  Arquitectura: [
    'Planea una caminata por arquitectura republicana en el centro historico.',
    'Arma un recorrido por iglesias y miradores con enfoque fotografico.',
    'Recomiendame una ruta de edificios iconicos con contexto cultural local.',
  ],
  Naturaleza: [
    'Crea un plan ecoturistico de medio dia en los alrededores de Manizales.',
    'Quiero una ruta suave de senderismo con vistas panoramicas y cafe.',
    'Sugiereme un plan de bosque de niebla y avistamiento de aves.',
  ],
  Gastronomia: [
    'Disename una noche gastronomica con cocina local y vista urbana.',
    'Quiero una ruta de restaurantes tradicionales y experiencia cultural.',
    'Recomiendame un plan foodie en Manizales con presupuesto medio.',
  ],
}

export const ChatPage = () => {
  const [activePromptCategory, setActivePromptCategory] = useState<string | null>(null)

  const activePromptList = useMemo(() => {
    if (!activePromptCategory) {
      return []
    }

    return predefinedPrompts[activePromptCategory] ?? []
  }, [activePromptCategory])

  const togglePromptCategory = (label: string) => {
    setActivePromptCategory((current) => (current === label ? null : label))
  }

  return (
    <section className="flex min-h-[calc(100dvh-6.8rem)] items-start justify-center px-2 py-2 sm:px-3 sm:py-3 md:items-center md:py-4">
      <div className="w-full max-w-5xl space-y-4 sm:space-y-5 lg:space-y-6">
        <header className="space-y-1 text-center">
          <h2 className="font-display text-2xl tracking-tight sm:text-3xl md:text-4xl">
            Bienvenido, Juliana
          </h2>
          <p className="text-xs italic text-dashboard-text-main/60 sm:text-sm md:text-base">
            ¡Prepara tu nueva experiencia en Manizales!
          </p>
        </header>

        <div className="relative rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/88 p-3 shadow-[0_12px_40px_rgba(29,27,26,0.06)] backdrop-blur-xl sm:rounded-2xl sm:p-4 md:p-5">
          <div className="space-y-3 sm:space-y-4">
            <textarea
              className="h-16 w-full resize-none border-none bg-transparent font-display text-lg italic leading-relaxed text-dashboard-text-main outline-none placeholder:text-dashboard-text-main/25 sm:h-20 sm:text-xl md:h-24 md:text-2xl"
              placeholder="Crea un plan para manana por la tarde..."
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashboard-outline/15 pt-3 sm:pt-4">
              <div className="flex gap-3">
                <button
                  type="button"
                  className="rounded-full p-1.5 text-dashboard-text-main/60 transition-colors hover:bg-dashboard-surface-alt"
                >
                  <span className="material-symbols-outlined">attach_file</span>
                </button>
                <button
                  type="button"
                  className="rounded-full p-1.5 text-dashboard-text-main/60 transition-colors hover:bg-dashboard-surface-alt"
                >
                  <span className="material-symbols-outlined">image</span>
                </button>
              </div>

              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dashboard-primary px-5 py-2 text-[0.65rem] font-bold text-white transition-all hover:-translate-y-0.5 hover:shadow-xl sm:px-6 sm:py-2.5 sm:text-xs md:text-sm"
              >
                Crear Plan
                <span className="material-symbols-outlined text-sm sm:text-base">auto_awesome</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-4xl space-y-2.5 sm:space-y-3">
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 place-items-center sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 md:gap-5">
            {quickPrompts.map((prompt) => (
              <QuickPromptButton
                key={prompt.label}
                icon={prompt.icon}
                label={prompt.label}
                isActive={activePromptCategory === prompt.label}
                onClick={() => togglePromptCategory(prompt.label)}
              />
            ))}
          </div>

          <div
            className={`overflow-hidden rounded-2xl border border-dashboard-outline/25 bg-dashboard-surface/90 transition-all duration-300 ease-out ${
              activePromptCategory
                ? 'max-h-48 translate-y-0 opacity-100 sm:max-h-56'
                : 'max-h-0 -translate-y-1 opacity-0'
            }`}
          >
            <div className="p-3.5 sm:p-4 md:p-5">
              <h3 className="mb-2 text-[0.65rem] font-semibold uppercase tracking-widest text-dashboard-text-main/60">
                Prompts sugeridos: {activePromptCategory}
              </h3>

              <ul className="max-h-32 space-y-1.5 overflow-y-auto pr-1 sm:max-h-40 sm:space-y-2">
                {activePromptList.map((prompt) => (
                  <li key={prompt}>
                    <button
                      type="button"
                      className="w-full rounded-lg border border-dashboard-outline/20 bg-white/75 px-3 py-2 text-left text-[0.7rem] text-dashboard-text-main/85 transition-colors hover:border-dashboard-primary/40 hover:bg-dashboard-primary/5 sm:rounded-xl sm:text-sm"
                    >
                      {prompt}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
