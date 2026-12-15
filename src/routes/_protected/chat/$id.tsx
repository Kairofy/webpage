import { createFileRoute } from '@tanstack/react-router'
import { ConversationPage } from '../../../features/conversation/pages/ConversationPage'

export const Route = createFileRoute('/_protected/chat/$id')({
  component: ConversationPage,
})
