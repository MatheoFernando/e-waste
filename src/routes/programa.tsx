import { createFileRoute } from '@tanstack/react-router'
import Programa from '@/pages/Programa'

export const Route = createFileRoute('/programa')({
  component: Programa,
})
