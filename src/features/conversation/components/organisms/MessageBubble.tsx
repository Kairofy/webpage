import React from 'react'
import type { Message } from '../../dto/message.dto'
import type { AgentResponse, PlanResponse, ClarificationResponse, ChatResponse } from '../../dto/agent-response.dto'
import type { PlanContentDto } from '../../../plans/types'
import { PlanCard } from '../../../plans/components/organisms/PlanCard'
import { plansService } from '../../../plans/services/plans.binding'

interface MessageBubbleProps {
  message: Message
  onSelectPlan: (plan: PlanContentDto) => void
}

const AssistantText = ({ children }: { children: React.ReactNode }) => (
  <div className="font-body text-sm leading-relaxed text-dashboard-text-main/90">{children}</div>
)

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onSelectPlan }) => {
  const isUser = message.role === 'user'

  const handlePersistPlan = async (planId: string) => {
    await plansService.save(planId)
  }

  const renderAssistantContent = () => {
    if (typeof message.content === 'string') {
      return (
        <AssistantText>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </AssistantText>
      )
    }

    const response = message.content as AgentResponse

    if (response.type === 'clarification') {
      const clarification = response as ClarificationResponse
      return (
        <AssistantText>
          <div className="space-y-3">
            {clarification.questions.map((q, i) => (
              <p key={i} className="whitespace-pre-wrap">{q.question}</p>
            ))}
          </div>
        </AssistantText>
      )
    }

    if (response.type === 'chat') {
      const chat = response as ChatResponse
      return (
        <AssistantText>
          <p className="whitespace-pre-wrap">{chat.content}</p>
        </AssistantText>
      )
    }

    if (response.type === 'plan') {
      const planResp = response as PlanResponse
      const plan = planResp.plan
      const firstStopImage = plan.days[0]?.stops.find((s) => s.image_url)?.image_url ?? ''
      const budgetDisplay = plan.total_budget_cop
        ? `${plan.budget_currency} ${plan.total_budget_cop.toLocaleString('es-CO')}`
        : plan.budget_currency

      const googleMapsUrl = plan.days.find((d) => d.route?.google_maps_url)?.route?.google_maps_url

      return (
        <div className="space-y-3">
          <AssistantText>
            <p className="whitespace-pre-wrap">{planResp.content}</p>
          </AssistantText>
          <div
            className="cursor-pointer transition-all"
            onClick={() => onSelectPlan(plan)}
          >
            <PlanCard
              id={plan.id}
              title={plan.title}
              dateRange={`${plan.duration_days} día${plan.duration_days !== 1 ? 's' : ''}`}
              amountLabel="Presupuesto"
              amount={budgetDisplay}
              imageUrl={firstStopImage}
              status="Por Hacer"
              rating={0}
              variant="conversation"
              isPersisted={plan.is_persisted || planResp.is_persisted}
              onPersist={handlePersistPlan}
            />
          </div>
          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/maps ml-1 inline-flex items-center gap-1.5 py-1 transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              <span className="material-symbols-outlined text-[16px] text-[#4285F4]">
                location_on
              </span>
              <span className="bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC05] to-[#34A853] bg-clip-text text-[11px] font-bold text-transparent opacity-80 group-hover/maps:opacity-100 transition-opacity">
                Ver en Google Maps
              </span>
            </a>
          )}
        </div>
      )
    }

    return null
  }

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl bg-dashboard-surface-alt/60 px-4 py-2.5 font-body text-sm leading-relaxed text-dashboard-text-main">
          <p className="whitespace-pre-wrap">
            {typeof message.content === 'string' ? message.content : ''}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-4">
      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-dashboard-primary/10">
        <span className="material-symbols-outlined text-[14px] text-dashboard-primary/80">
          auto_awesome
        </span>
      </div>
      <div className="flex-1 min-w-0">{renderAssistantContent()}</div>
    </div>
  )
}
