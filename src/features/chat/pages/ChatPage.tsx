import { useMemo, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useDashboard } from '../../dashboard/hooks/useDashboard'
import { useCreateConversation } from '../../conversation/hooks/useConversations'
import { ConversationEntryPoint } from '../../conversation/components/ConversationEntryPoint'

export const ChatPage = () => {
  const navigate = useNavigate()
  const { data } = useDashboard()
  const [promptValue, setPromptValue] = useState('')
  const createConversation = useCreateConversation()

  const phrases = useMemo(() => {
    const name = data?.nickname || 'Viajero'
    return [`¡Hola, ${name}!`, '¿A dónde vamos hoy?']
  }, [data?.nickname])

  const handleCreateConversation = (content: string) => {
    const cleanPrompt = content.trim()
    if (!cleanPrompt || createConversation.isPending) return

    createConversation.mutate(cleanPrompt, {
      onSuccess: (conversation) => {
        setPromptValue('')
        void navigate({
          to: '/chat/$id',
          params: { id: conversation.id },
          state: { initialMessage: cleanPrompt },
        })
      },
    })
  }

  return (
    <section className="flex min-h-full w-full flex-col">
      <ConversationEntryPoint
        phrases={phrases}
        promptValue={promptValue}
        onPromptChange={setPromptValue}
        onSubmit={handleCreateConversation}
        isLoading={createConversation.isPending}
      />
    </section>
  )
}
