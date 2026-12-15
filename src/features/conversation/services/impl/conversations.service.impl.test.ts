import { beforeEach, describe, expect, it, vi } from "vitest"
import { ApiError } from "@/shared/lib/api/errors"
import { apiClient } from "@/shared/lib/api/client"
import type { ConversationApi } from "../../dto/conversation.dto"
import { ConversationsServiceImpl } from "./conversations.service.impl"

const conversation: ConversationApi = {
  id: "conv-1",
  title: "Viaje a Manizales",
  createdAt: "2026-01-01T00:00:00Z",
}

describe("ConversationsServiceImpl", () => {
  const service = new ConversationsServiceImpl()

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("gets conversations with default pagination and descending order", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce({ data: [conversation] })

    await expect(service.getAll()).resolves.toEqual({ data: [conversation] })
    expect(get).toHaveBeenCalledWith("/chat/conversations", {
      params: { limit: 5, order: "desc" },
    })
  })

  it("creates a conversation", async () => {
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce(conversation)

    await expect(service.create("Hola")).resolves.toEqual(conversation)
    expect(post).toHaveBeenCalledWith("/chat/conversations", { content: "Hola" })
  })

  it("normalizes a chat response when sending a message", async () => {
    const post = vi.spyOn(apiClient, "post").mockResolvedValueOnce({
      userMessageId: "u-1",
      messageId: "m-1",
      createdAt: "2026-01-01T00:00:00Z",
      response: { type: "chat", content: "Hola!", suggestedReplies: ["Plan"] },
    })

    await expect(service.sendMessage("conv-1", "Hola")).resolves.toEqual({
      userMessageId: "u-1",
      messageId: "m-1",
      createdAt: "2026-01-01T00:00:00Z",
      response: { type: "chat", content: "Hola!", suggestedReplies: ["Plan"] },
    })
    expect(post).toHaveBeenCalledWith("/chat/conversations/conv-1/messages", {
      content: "Hola",
    })
  })

  it("normalizes clarification responses", async () => {
    vi.spyOn(apiClient, "post").mockResolvedValueOnce({
      userMessageId: "u-1",
      messageId: "m-2",
      createdAt: "2026-01-01T00:00:00Z",
      response: {
        type: "clarification",
        questions: [
          { question: "¿Cuántos días?", suggestedReplies: ["2", "3"] },
          { question: "¿Presupuesto?", suggestedReplies: ["Bajo"] },
        ],
      },
    })

    await expect(service.sendMessage("conv-1", "Hola")).resolves.toMatchObject({
      response: {
        type: "clarification",
        content: "¿Cuántos días?",
        suggestedReplies: ["2", "3", "Bajo"],
      },
    })
  })

  it("loads and maps message history, filtering failed messages", async () => {
    const get = vi.spyOn(apiClient, "get").mockResolvedValueOnce({
      data: [
        {
          id: "m-1",
          role: "user",
          content: "Hola",
          status: "COMPLETED",
          createdAt: "2026-01-01T00:00:00Z",
        },
        {
          id: "m-2",
          role: "assistant",
          content: { type: "chat", content: "Hola!", suggestedReplies: [] },
          status: "COMPLETED",
          createdAt: "2026-01-01T00:00:01Z",
        },
        {
          id: "m-3",
          role: "assistant",
          content: null,
          status: "FAILED",
          createdAt: "2026-01-01T00:00:02Z",
        },
      ],
    })

    await expect(service.getMessages("conv-1")).resolves.toEqual([
      {
        id: "m-1",
        role: "user",
        content: "Hola",
        status: "COMPLETED",
        createdAt: "2026-01-01T00:00:00Z",
      },
      {
        id: "m-2",
        role: "assistant",
        content: { type: "chat", content: "Hola!", suggestedReplies: [] },
        status: "COMPLETED",
        createdAt: "2026-01-01T00:00:01Z",
      },
    ])
    expect(get).toHaveBeenCalledWith("/chat/conversations/conv-1/messages", {
      params: { limit: 50, order: "asc" },
    })
  })

  it("propagates ApiError", async () => {
    const error = new ApiError(500, null)
    vi.spyOn(apiClient, "get").mockRejectedValueOnce(error)

    await expect(service.getAll()).rejects.toBe(error)
  })
})
