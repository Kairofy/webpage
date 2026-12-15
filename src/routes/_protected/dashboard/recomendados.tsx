import { createFileRoute } from '@tanstack/react-router'
import { RecommendationsPage } from '../../../features/recommendations/pages/RecommendationsPage'

export const Route = createFileRoute('/_protected/dashboard/recomendados')({
  component: RecommendationsPage,
})
