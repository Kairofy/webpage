import type { PlanContentDto } from "../../plans/types"

export type ClarificationQuestion = {
  question: string
  suggestedReplies: string[]
}

export type ClarificationResponse = {
  type: "clarification"
  content: string
  suggestedReplies: string[]
  questions: ClarificationQuestion[]
}

export type ChatResponse = {
  type: "chat"
  content: string
  suggestedReplies: string[]
}

export type PlanResponse = {
  type: "plan"
  content: string
  plan: PlanContentDto
  is_persisted?: boolean
}

export type AgentResponse = ClarificationResponse | ChatResponse | PlanResponse
