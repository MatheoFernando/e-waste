import { createFileRoute } from '@tanstack/react-router'
import Concurso from '@/pages/Concurso'

export const Route = createFileRoute('/concurso')({
  component: Concurso,
})
