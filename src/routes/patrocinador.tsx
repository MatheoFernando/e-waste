import { createFileRoute } from '@tanstack/react-router'
import Patrocinador from '@/pages/Patrocinador'

export const Route = createFileRoute('/patrocinador')({
  component: Patrocinador,
})
