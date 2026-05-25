import { createFileRoute, Outlet, redirect, Link, useRouter } from '@tanstack/react-router'
import { getSession } from '@/lib/auth.functions'
import { authClient } from '@/lib/auth-client'
import { LayoutDashboard, Users, Settings, LogOut, BarChart3, Recycle } from 'lucide-react'
import logoImg from '@/assets/logo.jpg'

export const Route = createFileRoute('/dashboard')({
  beforeLoad: async () => {
    const session = await getSession()
    if (!session) {
      throw redirect({ to: '/login' })
    }
    return { user: session.user }
  },
  component: DashboardLayout,
})

function DashboardLayout() {
  const { user } = Route.useRouteContext() as { user: { name: string; email: string } }
  const router = useRouter()

  const handleSignOut = async () => {
    await authClient.signOut()
    router.navigate({ to: '/login' })
  }

  const navItems = [
    { icon: LayoutDashboard, label: 'Visão Geral', to: '/dashboard' },
    { icon: Users, label: 'Inscrições', to: '/dashboard/inscricoes' },
    { icon: BarChart3, label: 'Estatísticas', to: '/dashboard/estatisticas' },
    { icon: Settings, label: 'Configurações', to: '/dashboard/configuracoes' },
  ]

  return (
    <div className="min-h-screen flex bg-slate-950">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <Link to="/">
            <img src={logoImg} alt="E-Waste Forum Angola" className="h-10 w-auto rounded-lg" />
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === '/dashboard' }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-all group [&.active]:bg-secondary/15 [&.active]:text-secondary"
            >
              <item.icon className="h-4.5 w-4.5 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-800/50 mb-2">
            <div className="h-8 w-8 rounded-full bg-secondary/20 border border-secondary/30 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-secondary">
                {user?.name?.charAt(0)?.toUpperCase() ?? 'A'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name ?? 'Admin'}</p>
              <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Terminar Sessão
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}

