import { useCallback, useEffect, useRef, useState, lazy, Suspense, useMemo } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { mockApi } from '../../../../mockData'
import type { Message, ClarificationResponse } from '../types'
import type { Plan } from '../../plans/types'
import { MessageBubble } from '../components/MessageBubble'
import { LoadingDots } from '../../../components/atoms/LoadingDots'

const PlanMap = lazy(() => 
  import('../../plans/components/PlanMap').then(module => ({ default: module.PlanMap }))
)

type ConversationLocationState = {
  initialMessage?: string
}

export const ConversationPage = () => {
  const { id } = useParams<{ id: string }>()
  const location = useLocation()
  const navigate = useNavigate()

  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [promptValue, setPromptValue] = useState('')
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)
  const [isMapOpen, setIsMapOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  
  const hasSubmittedInitialPrompt = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const activeClarification = useMemo(() => {
    const lastMsg = messages[messages.length - 1]
    if (lastMsg?.role === 'assistant' && typeof lastMsg.content !== 'string' && lastMsg.content.type === 'clarification') {
      return lastMsg.content as ClarificationResponse
    }
    return null
  }, [messages])

  const handleSendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || !id) return

      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content,
        createdAt: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, userMsg])
      setPromptValue('')
      setIsLoading(true)

      try {
        const envelope = await mockApi.sendMessage(content)
        const agentMsg: Message = {
          id: envelope.messageId,
          role: 'assistant',
          content: envelope.response,
          createdAt: envelope.createdAt,
        }

        setMessages((prev) => [...prev, agentMsg])
        setSelectedIndex(0)
      } catch (error) {
        console.error('Error sending message:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [id],
  )

  useEffect(() => {
    if (!id) {
      navigate('/chat', { replace: true })
    }
  }, [id, navigate])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  useEffect(() => {
    const state = location.state as ConversationLocationState | null
    const initialMessage = state?.initialMessage?.trim()

    if (id && initialMessage && !hasSubmittedInitialPrompt.current) {
      hasSubmittedInitialPrompt.current = true
      
      // Defer execution to next tick to avoid synchronous setState in effect body
      setTimeout(() => {
        void handleSendMessage(initialMessage)
        navigate(`/chat/${id}`, { replace: true, state: null })
      }, 0)
    }
  }, [handleSendMessage, id, location.state, navigate])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (activeClarification) {
      const suggestions = activeClarification.suggestedReplies
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % suggestions.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length)
      } else if (e.key === 'Enter' && !e.shiftKey && !promptValue.trim()) {
        e.preventDefault()
        void handleSendMessage(suggestions[selectedIndex])
      }
    }

    if (e.key === 'Enter' && !e.shiftKey && promptValue.trim()) {
      e.preventDefault()
      void handleSendMessage(promptValue)
    }
  }

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan)
    setIsMapOpen(true)
  }

  return (
    <div className="flex h-[calc(100dvh-4rem)] overflow-hidden text-dashboard-text-main lg:h-[calc(100dvh-5rem)]">
      <section
        className={`flex flex-col transition-all duration-500 ease-in-out ${
          isMapOpen ? 'w-full lg:w-1/2' : 'w-full'
        }`}
      >
        <div className="flex flex-1 flex-col overflow-hidden">
          <div ref={scrollRef} className="custom-scrollbar flex-1 space-y-6 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12">
            {messages.length === 0 && !isLoading ? (
              <div className="grid h-full place-items-center">
                <div className="space-y-4 text-center max-w-sm">
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-dashboard-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-dashboard-primary">auto_awesome</span>
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-xl font-medium text-dashboard-text-main">Tu conversación está lista</p>
                    <p className="text-sm font-light text-dashboard-text-main/40">Describe tu plan y construimos la ruta ideal.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-4xl space-y-8">
                {messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    message={msg}
                    onSelectPlan={handleSelectPlan}
                  />
                ))}
                {isLoading && (
                  <div className="flex justify-start px-5">
                    <LoadingDots />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="w-full max-w-4xl mx-auto px-4 pb-6 pt-2 sm:px-8 lg:px-12">
            {activeClarification && !isLoading && (
              <div className="mb-4 space-y-2 animate-in slide-in-from-bottom-4 duration-300">
                <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-dashboard-text-main/30">Opciones recomendadas</p>
                <div className="space-y-1">
                  {activeClarification.suggestedReplies.map((reply, idx) => (
                    <button
                      key={idx}
                      onClick={() => void handleSendMessage(reply)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`group flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all ${
                        selectedIndex === idx 
                        ? 'bg-dashboard-primary/10 border border-dashboard-primary/20 translate-x-1' 
                        : 'bg-transparent border border-transparent hover:bg-dashboard-surface-alt/40'
                      }`}
                    >
                      <span className={`text-sm font-light leading-relaxed ${selectedIndex === idx ? 'text-dashboard-primary' : 'text-dashboard-text-main/70'}`}>
                        {reply}
                      </span>
                      {selectedIndex === idx && (
                        <div className="flex items-center gap-1.5 opacity-40 animate-in fade-in zoom-in-90">
                          <span className="text-[10px] font-bold uppercase tracking-tighter">Enter</span>
                          <span className="material-symbols-outlined text-sm">keyboard_return</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="relative group rounded-2xl border border-dashboard-outline/15 bg-dashboard-surface/40 p-2 shadow-2xl shadow-black/5 backdrop-blur-xl transition-all focus-within:border-dashboard-primary/40 focus-within:ring-1 focus-within:ring-dashboard-primary/10 dark:bg-dashboard-surface/20">
              <textarea
                value={promptValue}
                onChange={(e) => setPromptValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={activeClarification ? "Selecciona una opción o escribe aquí..." : "Escribe tu respuesta..."}
                className="min-h-[56px] max-h-32 w-full resize-none border-none bg-transparent p-4 font-display text-base font-light text-dashboard-text-main placeholder:text-dashboard-text-main/20 focus:ring-0"
                rows={Math.min(promptValue.split('\n').length || 1, 4)}
              />
              <div className="absolute right-4 bottom-4 flex items-center gap-3">
                <button
                  onClick={() => void handleSendMessage(promptValue)}
                  disabled={!promptValue.trim() || isLoading}
                  className="rounded-xl bg-dashboard-primary p-2.5 text-white shadow-xl shadow-dashboard-primary/20 transition-all hover:scale-105 active:scale-95 disabled:grayscale disabled:opacity-20"
                >
                  <span className="material-symbols-outlined text-[20px]">{isLoading ? 'sync' : 'auto_awesome'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`fixed inset-y-0 right-0 z-30 shadow-2xl transition-all duration-500 ease-in-out lg:relative lg:inset-auto lg:shadow-none ${
          isMapOpen ? 'w-full translate-x-0 lg:w-1/2' : 'w-full translate-x-full lg:w-0 lg:translate-x-0'
        }`}
      >
        {selectedPlan && (
          <Suspense
            fallback={
              <div className="flex h-full w-full flex-col items-center justify-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-dashboard-primary border-t-transparent" />
                <div className="text-xs font-bold uppercase tracking-widest text-dashboard-text-main/30">Trazando ruta...</div>
              </div>
            }
          >
            <div className="h-full w-full p-2 lg:p-4">
              <PlanMap plan={selectedPlan} onClose={() => setIsMapOpen(false)} />
            </div>
          </Suspense>
        )}
      </section>
    </div>
  )
}
