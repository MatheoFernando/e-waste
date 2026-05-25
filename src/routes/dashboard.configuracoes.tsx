import { createFileRoute } from '@tanstack/react-router'
import { Settings, Shield, Bell, Users, Globe, Save } from 'lucide-react'

export const Route = createFileRoute('/dashboard/configuracoes')({
  component: DashboardConfiguracoes,
})

function DashboardConfiguracoes() {
  return (
    <div className="p-8 space-y-8 text-white">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Configurações do Sistema</h1>
        <p className="text-sm text-slate-400 mt-1">Configure parâmetros do evento, segurança e notificações.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h2 className="text-base font-extrabold tracking-tight flex items-center gap-2">
              <Globe className="h-4.5 w-4.5 text-secondary" />
              Parâmetros do Fórum
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-450 block uppercase tracking-wider">Nome do Evento</label>
                <input
                  type="text"
                  defaultValue="E-Waste Forum Angola 2026"
                  className="w-full px-4 py-3 rounded-xl bg-slate-850 border border-slate-800 text-sm focus:outline-none focus:border-secondary text-slate-200"
                />
              </div>
              
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-450 block uppercase tracking-wider">Local do Evento</label>
                <input
                  type="text"
                  defaultValue="HCTA, Luanda"
                  className="w-full px-4 py-3 rounded-xl bg-slate-850 border border-slate-800 text-sm focus:outline-none focus:border-secondary text-slate-200"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-450 block uppercase tracking-wider">Capacidade Máxima</label>
                <input
                  type="number"
                  defaultValue="1500"
                  className="w-full px-4 py-3 rounded-xl bg-slate-850 border border-slate-800 text-sm focus:outline-none focus:border-secondary text-slate-200"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-slate-450 block uppercase tracking-wider">E-mail Comercial</label>
                <input
                  type="email"
                  defaultValue="info@ewaste.ao"
                  className="w-full px-4 py-3 rounded-xl bg-slate-850 border border-slate-800 text-sm focus:outline-none focus:border-secondary text-slate-200"
                />
              </div>
            </div>

            <div className="pt-2 text-right">
              <button className="bg-[#00B98B] hover:bg-[#00B98B]/95 text-white font-bold rounded-xl px-5 py-3 text-xs shadow-md inline-flex items-center gap-1.5 transition-colors cursor-pointer">
                <Save className="h-4 w-4" />
                <span>Salvar Alterações</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h2 className="text-base font-extrabold tracking-tight flex items-center gap-2">
              <Shield className="h-4.5 w-4.5 text-secondary" />
              Segurança e Autenticação
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-850/50 border border-slate-800/80">
                <div>
                  <p className="text-sm font-bold text-slate-200">Exigir NIF no Registo</p>
                  <p className="text-xs text-slate-400 mt-0.5">Tornar o preenchimento do NIF obrigatório para todos.</p>
                </div>
                <div className="h-6 w-11 bg-[#00B98B]/20 border border-[#00B98B]/30 rounded-full relative p-0.5 cursor-pointer">
                  <div className="h-4.5 w-4.5 bg-[#00B98B] rounded-full absolute right-0.5 top-0.5" />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-850/50 border border-slate-800/80">
                <div>
                  <p className="text-sm font-bold text-slate-200">Autenticação de Dois Fatores (2FA)</p>
                  <p className="text-xs text-slate-400 mt-0.5">Exigir código via app nas tentativas de login dos admins.</p>
                </div>
                <div className="h-6 w-11 bg-slate-800 border border-slate-700 rounded-full relative p-0.5 cursor-pointer">
                  <div className="h-4.5 w-4.5 bg-slate-500 rounded-full absolute left-0.5 top-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h2 className="text-base font-extrabold tracking-tight flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-secondary" />
              Notificações
            </h2>
            <div className="space-y-3.5 text-left text-sm text-slate-350">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="mt-1 rounded bg-slate-850 border-slate-800 text-secondary focus:ring-0 focus:ring-offset-0" />
                <span>E-mail de boas-vindas ao participante</span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="mt-1 rounded bg-slate-850 border-slate-800 text-secondary focus:ring-0 focus:ring-offset-0" />
                <span>Notificação de nova inscrição (Admin)</span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-1 rounded bg-slate-850 border-slate-800 text-secondary focus:ring-0 focus:ring-offset-0" />
                <span>Lembrete do evento 24h antes</span>
              </label>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
