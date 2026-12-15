import { useCallback, useEffect, useRef, useState, lazy, Suspense, useMemo } from 'react'
import { useLocation, useNavigate, useParams } from '@tanstack/react-router'
import { useQueryClient } from '@tanstack/react-query'
import { conversationsService } from '../services/conversations.binding'
import type { Message } from '../dto/message.dto'
import type { AgentResponse, ClarificationResponse, ChatResponse } from '../dto/agent-response.dto'
import type { PlanContentDto } from '../../plans/types'
import { MessageBubble } from '../components/organisms/MessageBubble'
import { LoadingDots } from '@/shared/components/atoms/LoadingDots'

const PlanMap = lazy(() =>
  import('../../plans/components/organisms/PlanMap').then((module) => ({ default: module.PlanMap })),
)

type ConversationLocationState = {
  initialMessage?: string
}

export const ConversationPage = () => {
  const { id } = useParams({ strict: false }) as { id?: string }
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [promptValue, setPromptValue] = useState('')
  const [selectedPlan, setSelectedPlan] = useState<PlanContentDto | null>(null)
  const [isMapOpen, setIsMapOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const hasSubmittedInitialPrompt = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const activeSuggestions = useMemo(() => {
    const lastMsg = messages[messages.length - 1]
    if (lastMsg?.role !== 'assistant' || typeof lastMsg.content === 'string') return null
    const resp = lastMsg.content as AgentResponse
    if (resp.type === 'clarification') return (resp as ClarificationResponse).suggestedReplies
    if (resp.type === 'chat' && (resp as ChatResponse).suggestedReplies?.length)
      return (resp as ChatResponse).suggestedReplies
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
        const envelope = await conversationsService.sendMessage(id, content)
        const agentMsg: Message = {
          id: envelope.messageId,
          role: 'assistant',
          content: envelope.response,
          createdAt: envelope.createdAt,
        }

        setMessages((prev) => [...prev, agentMsg])
        setSelectedIndex(0)
        void queryClient.invalidateQueries({ queryKey: ['conversations'] })
      } catch (error) {
        console.error('Error sending message:', error)
      } finally {
        setIsLoading(false)
      }
    },
    [id, queryClient],
  )

  useEffect(() => {
    if (!id) {
      void navigate({ to: '/chat', replace: true })
    }
  }, [id, navigate])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  // Load history for existing conversations (no initialMessage)
  useEffect(() => {
    if (!id) return
    const state = location.state as ConversationLocationState | null
    if (state?.initialMessage) return

    let active = true
    void (async () => {
      setIsLoading(true)
      try {
        const msgs = await conversationsService.getMessages(id)
        if (active) setMessages(msgs)
      } catch (error) {
        console.error(error)
      } finally {
        if (active) setIsLoading(false)
      }
    })()

    return () => {
      active = false
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  // Send initial message for new conversations
  useEffect(() => {
    const state = location.state as ConversationLocationState | null
    const initialMessage = state?.initialMessage?.trim()

    if (id && initialMessage && !hasSubmittedInitialPrompt.current) {
      hasSubmittedInitialPrompt.current = true
      setTimeout(() => {
        void handleSendMessage(initialMessage)
        void navigate({ to: '/chat/$id', params: { id }, replace: true, state: {} })
      }, 0)
    }
  }, [handleSendMessage, id, location.state, navigate])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (activeSuggestions) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % activeSuggestions.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + activeSuggestions.length) % activeSuggestions.length)
      } else if (e.key === 'Enter' && !e.shiftKey && !promptValue.trim()) {
        e.preventDefault()
        void handleSendMessage(activeSuggestions[selectedIndex])
      }
    }

    if (e.key === 'Enter' && !e.shiftKey && promptValue.trim()) {
      e.preventDefault()
      void handleSendMessage(promptValue)
    }
  }

  const handleSelectPlan = (plan: PlanContentDto) => {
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
          <div
            ref={scrollRef}
            className="custom-scrollbar flex-1 space-y-6 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12"
          >
            {messages.length === 0 && !isLoading ? (
              <div className="grid h-full place-items-center">
                <div className="space-y-4 text-center max-w-sm">
                  <div className="mx-auto w-12 h-12 rounded-2xl bg-dashboard-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-dashboard-primary">
                      auto_awesome
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-xl font-medium text-dashboard-text-main">
                      Tu conversación está lista
                    </p>
                    <p className="text-sm font-light text-dashboard-text-main/40">
                      Describe tu plan y construimos la ruta ideal.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mx-auto w-full max-w-4xl space-y-8">
                {messages.map((msg) => (
                  <MessageBubble key={msg.id} message={msg} onSelectPlan={handleSelectPlan} />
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
            {activeSuggestions && !isLoading && (
              <div className="mb-4 space-y-2 animate-in slide-in-from-bottom-4 duration-300">
                <p className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-dashboard-text-main/30">
                  Opciones recomendadas
                </p>
                <div className="space-y-1">
                  {activeSuggestions.map((reply, idx) => (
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
                      <span
                        className={`text-sm font-light leading-relaxed ${
                          selectedIndex === idx
                            ? 'text-dashboard-primary'
                            : 'text-dashboard-text-main/70'
                        }`}
                      >
                        {reply}
                      </span>
                      {selectedIndex === idx && (
                        <div className="flex items-center gap-1.5 opacity-40 animate-in fade-in zoom-in-90">
                          <span className="text-[10px] font-bold uppercase tracking-tighter">
                            Enter
                          </span>
                          <span className="material-symbols-outlined text-sm">keyboard_return</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="relative flex items-end gap-2 rounded-2xl bg-dashboard-surface-alt/50 px-4 py-2.5 transition-all focus-within:bg-dashboard-surface-alt/80">
              <textarea
                value={promptValue}
                onChange={(e) => setPromptValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  activeSuggestions
                    ? 'Selecciona una opción o escribe aquí...'
                    : 'Escribe tu respuesta...'
                }
                className="min-h-[40px] max-h-32 w-full resize-none border-none bg-transparent py-2 font-body text-sm text-dashboard-text-main placeholder:text-dashboard-text-main/30 focus:ring-0"
                rows={Math.min(promptValue.split('\n').length || 1, 4)}
              />
              <div className="flex items-center gap-3 mb-1">
                <button
                  onClick={() => void handleSendMessage(promptValue)}
                  disabled={!promptValue.trim() || isLoading}
                  className="rounded-full bg-dashboard-primary p-2 text-white transition-all hover:bg-dashboard-primary/90 active:scale-95 disabled:bg-dashboard-text-main/5 disabled:text-dashboard-text-main/20"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] font-bold ${isLoading ? 'animate-spin' : ''}`}
                  >
                    {isLoading ? 'sync' : 'arrow_upward'}
                  </span>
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
                <div className="text-xs font-bold uppercase tracking-widest text-dashboard-text-main/30">
                  Trazando ruta...
                </div>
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
