import TypewriterHeading from '../../../components/TypewriterHeading'
import { QuickPromptButton } from './QuickPromptButton'
import { useIsMobile } from '../../../hooks/useMediaQuery'

type ConversationEntryPointProps = {
  phrases: string[]
  promptValue: string
  onPromptChange: (value: string) => void
  onSubmit: (content: string) => void
}

const quickPrompts = [
  { icon: 'coffee', label: 'Cafe' },
  { icon: 'account_balance', label: 'Arquitectura' },
  { icon: 'forest', label: 'Naturaleza' },
  { icon: 'restaurant', label: 'Gastronomia' },
]

export const ConversationEntryPoint = ({
  phrases,
  promptValue,
  onPromptChange,
  onSubmit,
}: ConversationEntryPointProps) => {
  const isMobile = useIsMobile()

  return (
    <div className="relative flex min-h-[calc(100vh-10rem)] w-full flex-col items-center p-4 sm:justify-center sm:p-6 animate-in fade-in zoom-in-95 duration-1000">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-12 h-64 w-64 rounded-full bg-dashboard-primary/10 blur-3xl" />
        <div className="absolute -right-24 bottom-4 h-72 w-72 rounded-full bg-dashboard-secondary/10 blur-3xl" />
      </div>

      <header className="flex flex-1 w-full flex-col items-center justify-center text-center">
        <TypewriterHeading
          phrases={phrases}
          loop={false}
          className="mb-2 w-full text-center"
          fontClass="font-display text-3xl font-medium sm:text-4xl md:text-5xl lg:text-5xl text-center"
        />
      </header>

      <div className="relative z-10 w-full max-w-3xl space-y-6 mt-auto sm:mt-0 sm:space-y-10">
        <div className="relative rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/40 p-3 shadow-[0_12px_40px_rgba(29,27,26,0.06)] backdrop-blur-xl transition-all focus-within:border-dashboard-primary/40 focus-within:ring-1 focus-within:ring-dashboard-primary/20 sm:rounded-2xl sm:p-4 md:p-5 dark:bg-dashboard-surface/20">
          <div className="space-y-3 sm:space-y-4">
            <textarea
              value={promptValue}
              onChange={(e) => onPromptChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  onSubmit(promptValue)
                }
              }}
              className="h-12 w-full resize-none border-none bg-transparent font-display text-lg font-light leading-relaxed text-dashboard-text-main outline-none placeholder:text-dashboard-text-main/20 sm:h-16 sm:text-xl md:h-20 md:text-2xl"
              placeholder="¿Qué tienes en mente para hoy?"
            />

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-dashboard-outline/10 pt-3 sm:pt-4">
              <button
                type="button"
                onClick={() => onSubmit(promptValue)}
                disabled={!promptValue.trim()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-dashboard-primary px-4 py-2 text-[0.65rem] font-medium text-white transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:pointer-events-none disabled:grayscale disabled:opacity-30 sm:px-6 sm:py-2.5 sm:text-xs md:text-sm"
              >
                {!isMobile && <span>Crear Plan</span>}
                <span className="material-symbols-outlined text-sm sm:text-base">auto_awesome</span>
              </button>
            </div>
          </div>
        </div>

        {!isMobile && (
          <div className="flex items-center justify-center gap-6 overflow-x-auto py-2 no-scrollbar">
            {quickPrompts.map((prompt) => (
              <div key={prompt.label} className="flex-shrink-0">
                <QuickPromptButton
                  icon={prompt.icon}
                  label={prompt.label}
                  onClick={() => onSubmit(`Quiero un plan de ${prompt.label}`)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
