import { createFileRoute } from '@tanstack/react-router'
import Oradores from '@/pages/Oradores'

export const Route = createFileRoute('/oradores')({
  component: Oradores,
})
