import type { Plan } from '../plans/types'

export type PlanResponse = {
  type: 'plan'
  content: string
  plan: Plan
}

export type ClarificationResponse = {
  type: 'clarification'
  content: string
  suggestedReplies: string[]
}

export type AgentResponse = ClarificationResponse | PlanResponse

export type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string | AgentResponse
  createdAt: string
}

export type MessageEnvelope = {
  messageId: string
  createdAt: string
  response: AgentResponse
}
