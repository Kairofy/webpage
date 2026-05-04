import type { PlanContentDto } from '../plans/types'

// ── Agent response types (match BFF MessageEnvelopeDto) ───────────────────────

export type ClarificationQuestion = {
  question: string
  suggestedReplies: string[]
}

export type ClarificationResponse = {
  type: 'clarification'
  content: string
  suggestedReplies: string[]
  questions: ClarificationQuestion[]
}

export type ChatResponse = {
  type: 'chat'
  content: string
  suggestedReplies: string[]
}

export type PlanResponse = {
  type: 'plan'
  content: string
  plan: PlanContentDto
  is_persisted?: boolean
}

export type AgentResponse = ClarificationResponse | ChatResponse | PlanResponse

// ── Message types ─────────────────────────────────────────────────────────────

export type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string | AgentResponse
  createdAt: string
  status?: 'PROCESSING' | 'COMPLETED' | 'FAILED'
}

export type MessageEnvelope = {
  userMessageId: string
  messageId: string
  createdAt: string
  response: AgentResponse
}

// ── Conversation API types ────────────────────────────────────────────────────

export type ConversationApi = {
  id: string
  title: string
  createdAt: string
  lastMessageAt?: string | null
}

export type ConversationListApi = {
  data: ConversationApi[]
  nextCursor?: string | null
}
