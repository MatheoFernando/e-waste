import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from '@/sections/Nav'
import Header from '@/sections/Header'
import Footer from '@/sections/Footer'

interface RouteMeta {
  title: string
  subtitle: string
  category: string
  bgGradient?: string
}

const ROUTE_METADATA: Record<string, RouteMeta> = {
  '/sobre': {
    title: 'Sobre o Fórum',
    subtitle: 'Conheça a nossa missão, visão, pilares da economia circular e os objetivos estratégicos para impulsionar a sustentabilidade tecnológica em Angola.',
    category: 'Sobre o Fórum',
  },
  '/programa': {

    title: 'Programa do Evento',
    subtitle: 'Consulte a agenda detalhada das palestras, mesas redondas, workshops técnicos e sessões de networking.',
    category: 'Agenda Oficial',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/oradores': {
    title: 'Oradores Convidados',
    subtitle: 'Líderes de pensamento, ambientalistas, governantes e fundadores de startups de reciclagem eletrónica.',
    category: 'Especialistas',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/participantes': {
    title: 'Diretório de Participantes',
    subtitle: 'Conecte-se com investigadores, ativistas, executivos e profissionais que fazem a diferença na gestão de resíduos.',
    category: 'Comunidade & Networking',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/concurso': {
    title: 'Concurso de Ideias Sustentáveis',
    subtitle: 'Acelerando ideias verdes que resolvem o problema dos resíduos eletrónicos em Angola. Prémios de até 1.5M Kz.',
    category: 'Prémio E-Inovação',
    bgGradient: 'from-emerald-950 to-slate-955'
  },
  '/inscricao': {
    title: 'Registo de Participação',
    subtitle: 'Inscreva-se gratuitamente para participar presencialmente ou aceder aos painéis e debates via streaming.',
    category: 'Acreditação',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/patrocinador': {
    title: 'Tornar-se Patrocinador',
    subtitle: 'Associe a sua empresa à maior iniciativa ecológica do ano, demonstre responsabilidade corporativa e lidere a mudança.',
    category: 'Parcerias Estratégicas',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/expositor': {
    title: 'Tornar-se Expositor',
    subtitle: 'Garanta o seu espaço no pavilhão de exposições tecnológico e apresente produtos, protótipos e serviços sustentáveis.',
    category: 'Exposição GreenTech',
    bgGradient: 'from-tertiary to-slate-900'
  },
  '/submeter-ideia': {
    title: 'Submeter Ideia Verde',
    subtitle: 'Apresente o seu modelo de negócio, protótipo ou projeto de reciclagem de e-waste no concurso nacional de startups.',
    category: 'Candidatura de Ideias',
    bgGradient: 'from-emerald-950 to-slate-955'
  }
}

export default function RootLayout() {
  const location = useLocation()
  const path = location.pathname

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [path])

  const isHome = path === '/'
  const meta = ROUTE_METADATA[path]

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
      <Nav />

      {isHome ? (
        <Header variant="home" />
      ) : (
        <Header
          variant="page"
          title={meta?.title}
          subtitle={meta?.subtitle}
          category={meta?.category}
          bgGradient={meta?.bgGradient}
        />
      )}

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
