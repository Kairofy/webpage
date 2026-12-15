import TypewriterHeading from '@/shared/components/molecules/TypewriterHeading'
import { QuickPromptButton } from '../molecules/QuickPromptButton'
import { useIsMobile } from '@/shared/hooks/useMediaQuery'

type ConversationEntryPointProps = {
  phrases: string[]
  promptValue: string
  onPromptChange: (value: string) => void
  onSubmit: (content: string) => void
  isLoading?: boolean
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
  isLoading = false,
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
        <div className="relative flex items-end gap-2 rounded-2xl bg-dashboard-surface-alt/50 px-4 py-3 transition-all focus-within:bg-dashboard-surface-alt/80 sm:px-6 sm:py-4">
          <div className="flex-1 space-y-3 sm:space-y-4">
            <textarea
              value={promptValue}
              onChange={(e) => onPromptChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  onSubmit(promptValue)
                }
              }}
              className="w-full resize-none border-none bg-transparent font-body text-lg font-light leading-relaxed text-dashboard-text-main outline-none placeholder:text-dashboard-text-main/20 sm:text-xl md:text-2xl"
              placeholder="¿Qué tienes en mente para hoy?"
              rows={2}
            />
          </div>
          <button
            type="button"
            onClick={() => onSubmit(promptValue)}
            disabled={!promptValue.trim() || isLoading}
            className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dashboard-primary text-white transition-all hover:bg-dashboard-primary/90 active:scale-95 disabled:bg-dashboard-text-main/5 disabled:text-dashboard-text-main/20 sm:h-12 sm:w-12"
          >
            <span className={`material-symbols-outlined text-xl font-bold sm:text-2xl ${isLoading ? 'animate-spin' : ''}`}>
              {isLoading ? 'sync' : 'arrow_upward'}
            </span>
          </button>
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
