import { ConversationsServiceImpl } from "./impl/conversations.service.impl"
import type { ConversationsService } from "./conversations.service"

export const conversationsService: ConversationsService = new ConversationsServiceImpl()
