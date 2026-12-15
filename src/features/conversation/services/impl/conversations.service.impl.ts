import { apiClient } from "@/shared/lib/api/client"
import type { AgentResponse, ClarificationQuestion } from "../../dto/agent-response.dto"
import type { ConversationApi, ConversationListApi } from "../../dto/conversation.dto"
import type { Message, MessageEnvelope } from "../../dto/message.dto"
import type { ConversationsService } from "../conversations.service"

const BASE = "/chat/conversations"

function normalizeAgentResponse(raw: Record<string, unknown>): AgentResponse {
  if (raw.type === "clarification") {
    const questions = (raw.questions as ClarificationQuestion[]) ?? []
    return {
      type: "clarification",
      questions,
      content: questions[0]?.question ?? "",
      suggestedReplies: questions.flatMap((q) => q.suggestedReplies ?? []),
    }
  }
  if (raw.type === "chat") {
    return {
      type: "chat",
      content: (raw.content as string) ?? "",
      suggestedReplies: (raw.suggestedReplies as string[]) ?? [],
    }
  }
  if (raw.type === "plan") {
    return {
      type: "plan",
      content: (raw.content as string) ?? "",
      plan: raw.plan as AgentResponse extends { plan: infer P } ? P : never,
    }
  }
  throw new Error(`Unknown agent response type: ${raw.type as string}`)
}

export class ConversationsServiceImpl implements ConversationsService {
  getAll(limit = 5): Promise<ConversationListApi> {
    return apiClient.get<ConversationListApi>(BASE, {
      params: { limit, order: "desc" },
    })
  }

  create(content: string): Promise<ConversationApi> {
    return apiClient.post<ConversationApi>(BASE, { content })
  }

  async sendMessage(conversationId: string, content: string): Promise<MessageEnvelope> {
    const raw = await apiClient.post<Record<string, unknown>>(
      `${BASE}/${conversationId}/messages`,
      { content },
    )

    return {
      userMessageId: raw.userMessageId as string,
      messageId: raw.messageId as string,
      createdAt: raw.createdAt as string,
      response: normalizeAgentResponse(raw.response as Record<string, unknown>),
    }
  }

  async getMessages(conversationId: string): Promise<Message[]> {
    const raw = await apiClient.get<{
      data: Array<{
        id: string
        role: "user" | "assistant"
        content: string | Record<string, unknown> | null
        status: "PROCESSING" | "COMPLETED" | "FAILED"
        createdAt: string
      }>
    }>(`${BASE}/${conversationId}/messages`, {
      params: { limit: 50, order: "asc" },
    })

    return raw.data
      .filter((m) => m.status !== "FAILED")
      .map((m) => ({
        id: m.id,
        role: m.role,
        status: m.status,
        createdAt: m.createdAt,
        content:
          m.role === "user" || typeof m.content === "string"
            ? (m.content as string)
            : m.content != null
              ? normalizeAgentResponse(m.content as Record<string, unknown>)
              : "",
      }))
  }
}
