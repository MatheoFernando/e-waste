import { createFileRoute } from '@tanstack/react-router'
import { Users, TrendingUp, Calendar, Award, ArrowUpRight, Activity, CheckCircle2, Clock } from 'lucide-react'

export const Route = createFileRoute('/dashboard/')({
  component: DashboardIndex,
})

const stats = [
  { label: 'Total de Inscrições', value: '1 248', icon: Users, change: '+12%', trend: 'up', color: 'text-secondary', bg: 'bg-secondary/10' },
  { label: 'Passe VIP', value: '342', icon: Award, change: '+8%', trend: 'up', color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { label: 'Passe Standard', value: '906', icon: TrendingUp, change: '+14%', trend: 'up', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Dias para o Evento', value: '47', icon: Calendar, change: '', trend: 'neutral', color: 'text-purple-400', bg: 'bg-purple-400/10' },
]

const recentRegistrations = [
  { name: 'Jonas Paulo Cardoso', type: 'VIP', status: 'Confirmado', date: 'há 5 min', amount: '57.000 Kz' },
  { name: 'Maria do Carmo Lopes', type: 'Standard', status: 'Confirmado', date: 'há 18 min', amount: '4.000 Kz' },
  { name: 'Bernardo Teixeira', type: 'VIP', status: 'Confirmado', date: 'há 32 min', amount: '57.000 Kz' },
  { name: 'Ana Beatriz Mateus', type: 'Standard', status: 'Pendente', date: 'há 1h', amount: '4.000 Kz' },
  { name: 'Filipe Nascimento', type: 'VIP', status: 'Confirmado', date: 'há 2h', amount: '57.000 Kz' },
  { name: 'Catarina Menezes', type: 'Standard', status: 'Confirmado', date: 'há 3h', amount: '4.000 Kz' },
]

function DashboardIndex() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Visão Geral</h1>
          <p className="text-sm text-slate-400 mt-1">E-Waste Forum Angola 2026 — Painel de Administração</p>
        </div>
        <div className="flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-4 py-2">
          <Activity className="h-3.5 w-3.5 text-secondary" />
          <span className="text-xs font-bold text-secondary">Sistema Activo</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              {stat.change && (
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                  <ArrowUpRight className="h-3 w-3" />
                  {stat.change}
                </span>
              )}
            </div>
            <div>
              <p className="text-3xl font-extrabold text-white">{stat.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Registrations */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 className="text-sm font-extrabold text-white">Inscrições Recentes</h2>
          <button className="text-xs text-secondary hover:text-primary transition-colors font-medium">
            Ver todas →
          </button>
        </div>
        <div className="divide-y divide-slate-800">
          {recentRegistrations.map((reg, i) => (
            <div key={i} className="flex items-center justify-between px-6 py-3.5">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-slate-300">
                    {reg.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{reg.name}</p>
                  <p className="text-[11px] text-slate-400">{reg.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  reg.type === 'VIP'
                    ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                    : 'bg-blue-400/10 text-blue-400 border border-blue-400/20'
                }`}>
                  {reg.type}
                </span>
                <span className={`flex items-center gap-1 text-[11px] font-medium ${
                  reg.status === 'Confirmado' ? 'text-emerald-400' : 'text-amber-400'
                }`}>
                  {reg.status === 'Confirmado'
                    ? <CheckCircle2 className="h-3 w-3" />
                    : <Clock className="h-3 w-3" />
                  }
                  {reg.status}
                </span>
                <span className="text-sm font-bold text-white hidden sm:block">{reg.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
