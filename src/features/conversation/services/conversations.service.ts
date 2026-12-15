import type { ConversationApi, ConversationListApi } from "../dto/conversation.dto"
import type { Message, MessageEnvelope } from "../dto/message.dto"

export interface ConversationsService {
  getAll(limit?: number): Promise<ConversationListApi>
  create(content: string): Promise<ConversationApi>
  getMessages(conversationId: string): Promise<Message[]>
  sendMessage(conversationId: string, content: string): Promise<MessageEnvelope>
}
