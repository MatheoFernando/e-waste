import { createFileRoute } from '@tanstack/react-router'
import { Users, Search, Filter, Mail, Phone, Download, Plus, CheckCircle2, Clock } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/dashboard/inscricoes')({
  component: DashboardInscricoes,
})

const initialParticipants = [
  { id: '1', name: 'Jonas Paulo Cardoso', email: 'jonas.cardoso@gmail.com', phone: '923 456 789', type: 'VIP', status: 'Confirmado', date: '25/05/2026', amount: '57.000 Kz' },
  { id: '2', name: 'Maria do Carmo Lopes', email: 'maria.lopes@hotmail.com', phone: '931 789 123', type: 'Standard', status: 'Confirmado', date: '25/05/2026', amount: '4.000 Kz' },
  { id: '3', name: 'Bernardo Teixeira', email: 'bernardo.t@outlook.com', phone: '945 123 456', type: 'VIP', status: 'Confirmado', date: '25/05/2026', amount: '57.000 Kz' },
  { id: '4', name: 'Ana Beatriz Mateus', email: 'ana.mateus@netcabo.co.ao', phone: '924 987 654', type: 'Standard', status: 'Pendente', date: '24/05/2026', amount: '4.000 Kz' },
  { id: '5', name: 'Filipe Nascimento', email: 'f.nascimento@live.com.pt', phone: '912 345 678', type: 'VIP', status: 'Confirmado', date: '24/05/2026', amount: '57.000 Kz' },
  { id: '6', name: 'Catarina Menezes', email: 'catarina.m@gmail.com', phone: '932 654 987', type: 'Standard', status: 'Confirmado', date: '24/05/2026', amount: '4.000 Kz' },
  { id: '7', name: 'Domingos Simão', email: 'domingos.simao@yahoo.com', phone: '923 111 222', type: 'Standard', status: 'Confirmado', date: '23/05/2026', amount: '4.000 Kz' },
  { id: '8', name: 'Esperança Gouveia', email: 'esperanca.g@gmail.com', phone: '941 333 444', type: 'VIP', status: 'Pendente', date: '23/05/2026', amount: '57.000 Kz' },
]

function DashboardInscricioes() {
  const [participants] = useState(initialParticipants)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredParticipants = participants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="p-8 space-y-8 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Participantes Inscritos</h1>
          <p className="text-sm text-slate-400 mt-1">Gerencie a lista completa de credenciados no fórum.</p>
        </div>
        <button className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-xl px-4 py-2.5 text-xs shadow-md inline-flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto">
          <Download className="h-4 w-4" />
          <span>Exportar XLS</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-500" />
          <input
            type="text"
            placeholder="Pesquisar por nome ou e-mail..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-sm focus:outline-none focus:border-secondary/60 transition-colors"
          />
        </div>
        <button className="bg-slate-900 border border-slate-800 text-slate-300 hover:text-white rounded-xl px-4 py-3 text-sm inline-flex items-center gap-1.5 hover:border-slate-700 transition-colors cursor-pointer justify-center">
          <Filter className="h-4.5 w-4.5" />
          <span>Filtrar</span>
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Nome</th>
                <th className="px-6 py-4">Contacto</th>
                <th className="px-6 py-4">Tipo de Passe</th>
                <th className="px-6 py-4">Data Registo</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredParticipants.map(p => (
                <tr key={p.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-slate-850 flex items-center justify-center border border-slate-750 font-bold text-slate-300 text-sm shrink-0">
                        {p.name.charAt(0)}
                      </div>
                      <span className="font-bold text-sm text-slate-200">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4.5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Mail className="h-3 w-3" />
                        <span>{p.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-450">
                        <Phone className="h-3 w-3" />
                        <span>{p.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4.5">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                      p.type === 'VIP'
                        ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20'
                        : 'bg-blue-400/10 text-blue-400 border border-blue-400/20'
                    }`}>
                      {p.type}
                    </span>
                  </td>
                  <td className="px-6 py-4.5 text-xs text-slate-400 font-medium">
                    {p.date}
                  </td>
                  <td className="px-6 py-4.5">
                    <span className={`flex items-center gap-1 text-[11px] font-bold ${
                      p.status === 'Confirmado' ? 'text-emerald-450' : 'text-amber-450'
                    }`}>
                      {p.status === 'Confirmado'
                        ? <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        : <Clock className="h-3 w-3 text-amber-400" />
                      }
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4.5 text-sm font-extrabold text-slate-200">
                    {p.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
