import { createFileRoute } from '@tanstack/react-router'
import Expositor from '@/pages/Expositor'

export const Route = createFileRoute('/expositor')({
  component: Expositor,
})
