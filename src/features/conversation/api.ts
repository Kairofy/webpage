import type {
  AgentResponse,
  ClarificationQuestion,
  ConversationApi,
  ConversationListApi,
  Message,
  MessageEnvelope,
} from './types'
import type { ApiError } from '@/shared/lib/api/errors'

const API_URL = import.meta.env.VITE_API_URL

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    throw { ...(data || {}), status: response.status } as ApiError
  }

  return data as T
}

function normalizeAgentResponse(raw: Record<string, unknown>): AgentResponse {
  if (raw.type === 'clarification') {
    const questions = (raw.questions as ClarificationQuestion[]) ?? []
    return {
      type: 'clarification',
      questions,
      content: questions[0]?.question ?? '',
      suggestedReplies: questions.flatMap((q) => q.suggestedReplies ?? []),
    }
  }
  if (raw.type === 'chat') {
    return {
      type: 'chat',
      content: (raw.content as string) ?? '',
      suggestedReplies: (raw.suggestedReplies as string[]) ?? [],
    }
  }
  if (raw.type === 'plan') {
    return {
      type: 'plan',
      content: (raw.content as string) ?? '',
      plan: raw.plan as AgentResponse extends { plan: infer P } ? P : never,
    }
  }
  throw new Error(`Unknown agent response type: ${raw.type as string}`)
}

export async function createConversation(content: string): Promise<ConversationApi> {
  return apiFetch<ConversationApi>('/chat/conversations', {
    method: 'POST',
    body: JSON.stringify({ content }),
  })
}

export async function sendMessage(
  conversationId: string,
  content: string,
): Promise<MessageEnvelope> {
  const response = await fetch(
    `${API_URL}/chat/conversations/${conversationId}/messages`,
    {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    },
  )

  const isJson = response.headers.get('content-type')?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    throw { ...(data || {}), status: response.status }
  }

  const raw = data as Record<string, unknown>
  return {
    userMessageId: raw.userMessageId as string,
    messageId: raw.messageId as string,
    createdAt: raw.createdAt as string,
    response: normalizeAgentResponse(raw.response as Record<string, unknown>),
  }
}

export async function listConversations(limit = 5): Promise<ConversationListApi> {
  return apiFetch<ConversationListApi>(`/chat/conversations?limit=${limit}&order=desc`)
}

export async function loadMessages(conversationId: string): Promise<Message[]> {
  const raw = await apiFetch<{
    data: Array<{
      id: string
      role: 'user' | 'assistant'
      content: string | Record<string, unknown> | null
      status: 'PROCESSING' | 'COMPLETED' | 'FAILED'
      createdAt: string
    }>
  }>(`/chat/conversations/${conversationId}/messages?limit=50&order=asc`)

  return raw.data
    .filter((m) => m.status !== 'FAILED')
    .map((m) => ({
      id: m.id,
      role: m.role,
      status: m.status,
      createdAt: m.createdAt,
      content:
        m.role === 'user' || typeof m.content === 'string'
          ? (m.content as string)
          : m.content != null
            ? normalizeAgentResponse(m.content as Record<string, unknown>)
            : '',
    }))
}
