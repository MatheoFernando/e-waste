import { createFileRoute } from '@tanstack/react-router'
import { BarChart3, TrendingUp, DollarSign, Wallet, Award, CreditCard, ShieldCheck } from 'lucide-react'

export const Route = createFileRoute('/dashboard/estatisticas')({
  component: DashboardEstatisticas,
})

function DashboardEstatisticas() {
  return (
    <div className="p-8 space-y-8 text-white">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Estatísticas Operacionais</h1>
        <p className="text-sm text-slate-400 mt-1">Análise detalhada de adesão, arrecadação e meios de pagamento.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 rounded-xl flex items-center justify-center">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Arrecadado</p>
              <p className="text-2xl font-extrabold text-white mt-0.5">23 118 000 Kz</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-amber-500/10 text-amber-450 border border-amber-500/20 rounded-xl flex items-center justify-center">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Receita Passes VIP</p>
              <p className="text-2xl font-extrabold text-white mt-0.5">19 494 000 Kz</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-blue-500/10 text-blue-450 border border-blue-500/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Receita Passes Standard</p>
              <p className="text-2xl font-extrabold text-white mt-0.5">3 624 000 Kz</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h2 className="text-base font-extrabold tracking-tight">Meios de Pagamento Utilizados</h2>
          
          <div className="space-y-4.5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span>Multicaixa Express (72%)</span>
                <span>898 transações</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span>Referência ATM (28%)</span>
                <span>350 transações</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <h2 className="text-base font-extrabold tracking-tight">Comparativo de Passes Adquiridos</h2>
          
          <div className="space-y-4.5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span>Passe Standard (73%)</span>
                <span>906 adquiridos</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: '73%' }} />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider">
                <span>Passe VIP (27%)</span>
                <span>342 adquiridos</span>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-amber-450 rounded-full" style={{ width: '27%' }} />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
