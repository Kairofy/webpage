import React from 'react'
import type { Message, AgentResponse, PlanResponse } from '../types'
import type { Plan } from '../../plans/types'
import { PlanCard } from '../../plans/components/PlanCard'

interface MessageBubbleProps {
  message: Message
  onSelectPlan: (plan: Plan) => void
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  onSelectPlan,
}) => {
  const isUser = message.role === 'user'

  const renderContent = () => {
    if (typeof message.content === 'string') {
      return <p className="whitespace-pre-wrap font-display text-sm font-light leading-relaxed">{message.content}</p>
    }

    const response = message.content as AgentResponse

    return (
      <div className="space-y-4">
        <p className="whitespace-pre-wrap font-display text-sm font-light leading-relaxed">{response.content}</p>

        {response.type === 'plan' && (
          <div
            className="mt-4 cursor-pointer rounded-xl transition-all hover:ring-2 hover:ring-dashboard-primary/40"
            onClick={() => onSelectPlan((response as PlanResponse).plan)}
          >
            <PlanCard
              title={(response as PlanResponse).plan.title}
              dateRange={`Día 1 - Día ${(response as PlanResponse).plan.duration.days}`}
              amountLabel="Presupuesto"
              amount={`${(response as PlanResponse).plan.budget.currency} ${(response as PlanResponse).plan.budget.total.toLocaleString()}`}
              imageUrl={(response as PlanResponse).plan.stops[0].imageUrl}
              status="Por Hacer"
              rating={4.5}
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={`mb-6 flex w-full ${isUser ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[85%] rounded-xl px-5 py-4 transition-all duration-300 ${
          isUser
            ? 'border border-dashboard-outline/10 bg-dashboard-surface-alt/30 text-dashboard-text-main'
            : 'border border-dashboard-outline/15 bg-dashboard-surface/40 text-dashboard-text-main shadow-sm backdrop-blur-sm'
        }`}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isUser ? 'text-dashboard-primary' : 'text-dashboard-secondary'}`}>
            {isUser ? 'Tú' : 'Agente'}
          </span>
          <span className="text-[9px] text-dashboard-text-main/40">
            {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        {renderContent()}
      </div>
    </div>
  )
}
