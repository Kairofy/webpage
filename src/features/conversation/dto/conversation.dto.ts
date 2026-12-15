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
