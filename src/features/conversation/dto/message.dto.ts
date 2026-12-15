import type { AgentResponse } from "./agent-response.dto"

export type Message = {
  id: string
  role: "user" | "assistant"
  content: string | AgentResponse
  createdAt: string
  status?: "PROCESSING" | "COMPLETED" | "FAILED"
}

export type MessageEnvelope = {
  userMessageId: string
  messageId: string
  createdAt: string
  response: AgentResponse
}
