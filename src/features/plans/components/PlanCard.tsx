import React, { useState } from 'react'

export type PlanStatus = 'Por Hacer' | 'En Progreso' | 'Finalizado'

type PlanCardProps = {
  id?: string
  title: string
  dateRange: string
  amountLabel: string
  amount: string
  imageUrl: string
  status: PlanStatus
  rating: number
  variant?: 'list' | 'conversation'
  isPersisted?: boolean
  onPersist?: (id: string) => Promise<void>
}

const statusClassMap: Record<PlanStatus, string> = {
  'Por Hacer': 'bg-dashboard-surface-alt/95 text-dashboard-text-main/70',
  'En Progreso': 'bg-[#ff9800] text-white',
  Finalizado: 'bg-dashboard-primary text-white',
}

const buildStars = (rating: number) => {
  return Array.from({ length: 5 }, (_, index) => {
    if (index + 1 <= rating) {
      return 'star'
    }
    if (index < rating) {
      return 'star_half'
    }
    return 'star'
  })
}

export const PlanCard = ({
  id,
  title,
  dateRange,
  amountLabel,
  amount,
  imageUrl,
  status,
  rating,
  variant = 'list',
  isPersisted = false,
  onPersist,
}: PlanCardProps) => {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(isPersisted)
  const [showPop, setShowPop] = useState(false)

  const stars = buildStars(rating)
  const isConversation = variant === 'conversation'

  const handlePersist = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!id || saved || saving || !onPersist) return

    setSaving(true)
    try {
      await onPersist(id)
      setShowPop(true)
      setTimeout(() => {
        setSaved(true)
        setShowPop(false)
      }, 600)
    } catch (error) {
      console.error('Failed to persist plan:', error)
    } finally {
      setSaving(false)
    }
  }

  if (isConversation) {
    return (
      <article className="group relative overflow-hidden rounded-xl border border-dashboard-outline/20 bg-dashboard-surface/95 p-5 transition-all hover:border-dashboard-primary/30">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-dashboard-primary/10 text-dashboard-primary">
            <span className="material-symbols-outlined text-2xl">
              {title.toLowerCase().includes('café') ? 'local_cafe' : 'map'}
            </span>
          </div>
          <div className="flex-1 min-w-0 space-y-1">
            <h3 className="font-body text-base font-semibold text-dashboard-text-main group-hover:text-dashboard-primary transition-colors truncate">
              {title}
            </h3>
            <div className="flex items-center gap-3 text-xs text-dashboard-text-main/60">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                {dateRange}
              </span>
              <span className="h-1 w-1 rounded-full bg-dashboard-text-main/20" />
              <span className="font-medium text-dashboard-primary">{amount}</span>
            </div>
          </div>
          
          {id && !saved && onPersist && (
            <button
              onClick={handlePersist}
              disabled={saving}
              className={`group/save relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all ${
                showPop ? 'scale-150 opacity-0' : 'hover:bg-dashboard-primary/10 active:scale-90'
              }`}
              title="Guardar Plan"
            >
              <span className={`material-symbols-outlined text-[18px] transition-colors ${
                saving ? 'animate-spin text-dashboard-primary/40' : 'text-dashboard-text-main/20 group-hover/save:text-dashboard-primary'
              }`}>
                {saving ? 'sync' : 'bookmark_add'}
              </span>
              {showPop && (
                <span className="absolute inset-0 animate-ping rounded-full bg-dashboard-primary/20" />
              )}
            </button>
          )}
        </div>
      </article>
    )
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-dashboard-outline/15 bg-dashboard-surface/90 shadow-sm transition-all hover:border-dashboard-primary/20">
      <div className="relative h-48 overflow-hidden sm:h-56">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wider shadow-sm ${statusClassMap[status]}`}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <h3 className="font-body text-xl font-semibold leading-tight text-dashboard-text-main transition-colors group-hover:text-dashboard-primary">
          {title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-dashboard-text-main/65">
          <span className="material-symbols-outlined text-sm">calendar_today</span>
          <span>{dateRange}</span>
        </div>

        <div className="flex items-center justify-between border-t border-dashboard-outline/10 pt-3.5">
          <div>
            <p className="mb-1 text-[0.6rem] font-bold uppercase tracking-widest text-dashboard-text-main/50">
              {amountLabel}
            </p>
            <p className="text-base font-bold text-dashboard-primary">{amount}</p>
          </div>

          <div className="flex gap-0.5 text-[#FFC107]">
            {stars.map((star, index) => (
              <span
                key={`${title}-star-${index}`}
                className={`material-symbols-outlined text-sm ${
                  star === 'star' || star === 'star_half'
                    ? ''
                    : 'text-dashboard-text-main/20'
                }`}
              >
                {star}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
