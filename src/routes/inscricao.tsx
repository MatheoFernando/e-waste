import React, { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { CheckCircle2, Plus, Trash2, ChevronRight, ShieldCheck, CreditCard, Building } from 'lucide-react'
import iconImg from '@/assets/Icon.png'

export const Route = createFileRoute('/inscricao')({
  component: InscricaoPage,
})

type Pacote = 'vip' | 'standard'
type Pagamento = 'multicaixa' | 'referencia'

interface Participante {
  nome: string
  nif: string
}

const PACOTES = {
  vip: {
    label: 'Passe Vip',
    price: 57000,
    priceLabel: '57.000,00 Kz',
    priceTag: '57.000,00 KZ',
    beneficios: [
      'Direito a convite para a Cerimônia de abertura',
      'Acesso Geral ao Fórum',
      'Acesso à Lugar Platinum nas Sessões',
      'Acesso à Zona de Exposição',
      'Direito à Livre Trânsito Interior',
      'Direito a almoço durante os três dias no Restaurante do HCTA',
      'Direito a Certificado de Participação',
    ],
  },
  standard: {
    label: 'Passe Standard',
    price: 4000,
    priceLabel: '4.000,00 Kz',
    priceTag: '4.000,00 KZ',
    beneficios: [
      'Acesso Geral ao Fórum',
      'Acesso as Sessões',
      'Acesso à Zona de Exposição',
      'Direito a Certificado de Participação',
    ],
  },
}

function InscricaoPage() {
  const [pacote, setPacote] = useState<Pacote>('vip')
  const [participantes, setParticipantes] = useState<Participante[]>([
    { nome: '', nif: '' },
    { nome: '', nif: '' },
    { nome: '', nif: '' },
  ])
  const [pagamento, setPagamento] = useState<Pagamento>('multicaixa')
  const [submitted, setSubmitted] = useState(false)

  const pacoteInfo = PACOTES[pacote]
  const total = pacoteInfo.price * participantes.length

  const formatKz = (value: number) => {
    return value.toLocaleString('pt-AO', { minimumFractionDigits: 2 }).replace('AOA', '') + ' Kz'
  }

  const addParticipante = () => {
    setParticipantes(p => [...p, { nome: '', nif: '' }])
  }

  const removeParticipante = (idx: number) => {
    if (participantes.length === 1) return
    setParticipantes(p => p.filter((_, i) => i !== idx))
  }

  const updateParticipante = (idx: number, field: keyof Participante, value: string) => {
    setParticipantes(p => p.map((pt, i) => i === idx ? { ...pt, [field]: value } : pt))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-lg bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-6">
          <div className="h-20 w-20 rounded-full bg-[#00B98B]/10 border-2 border-[#00B98B]/20 flex items-center justify-center mx-auto">
            <CheckCircle2 className="h-10 w-10 text-[#00B98B]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-[#002d4a]">Inscrição Registada!</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Obrigado pela sua inscrição no E-Waste Forum Angola 2026. Os detalhes do pagamento e confirmação foram enviados para o seu e-mail.
            </p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-left space-y-3">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Pacote:</span>
              <span className="font-bold text-slate-700">{pacoteInfo.label}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>Participantes:</span>
              <span className="font-bold text-slate-700">{participantes.length}x</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500 border-t border-slate-200 pt-2.5">
              <span className="font-semibold text-slate-600">Total Pago:</span>
              <span className="font-extrabold text-[#00B98B]">{formatKz(total)}</span>
            </div>
          </div>
          <button
            onClick={() => { setSubmitted(false); setParticipantes([{ nome: '', nif: '' }]) }}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#00B98B] text-white font-extrabold rounded-full py-4 text-sm hover:bg-[#00B98B]/90 transition-all shadow-md cursor-pointer"
          >
            Nova Inscrição
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-slate-100 flex flex-col font-sans">

      <div className="w-full px-4 sm:px-12 lg:px-[115px] pb-24 flex-1">
        <div className="max-w-7xl mx-auto bg-[#f4f5f6] rounded-[32px] p-6 sm:p-10 shadow-2xl border border-slate-200/80 space-y-12">

          <section className="space-y-6">
            <h2 className="text-xl font-extrabold text-[#002d4a] tracking-tight">Selecionar Pacote</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <button
                type="button"
                onClick={() => setPacote('vip')}
                className={`relative text-left rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full ${
                  pacote === 'vip'
                    ? 'bg-[#002133] border-[#00B98B] shadow-xl text-white'
                    : 'bg-[#002133] border-transparent hover:border-slate-700 text-white opacity-90'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-extrabold text-[#00B98B] tracking-wider uppercase bg-[#00B98B]/10 px-3 py-1 rounded-full">
                      {PACOTES.vip.priceTag}
                    </span>
                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      pacote === 'vip' ? 'border-[#00B98B] bg-[#00B98B]' : 'border-slate-500'
                    }`}>
                      {pacote === 'vip' && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold mb-6">Passe VIP</h3>

                  <ul className="space-y-3.5">
                    {PACOTES.vip.beneficios.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-normal">
                        <CheckCircle2 className="h-4 w-4 text-[#00B98B] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPacote('standard')}
                className={`relative text-left rounded-3xl p-8 border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full ${
                  pacote === 'standard'
                    ? 'bg-white border-[#00B98B] shadow-xl'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-extrabold text-[#00B98B] tracking-wider uppercase bg-[#00B98B]/10 px-3 py-1 rounded-full">
                      {PACOTES.standard.priceTag}
                    </span>
                    <div className={`h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      pacote === 'standard' ? 'border-[#00B98B] bg-[#00B98B]' : 'border-slate-300'
                    }`}>
                      {pacote === 'standard' && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold text-[#002d4a] mb-6">Passe Standard</h3>

                  <ul className="space-y-3.5">
                    {PACOTES.standard.beneficios.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600 leading-normal">
                        <CheckCircle2 className="h-4 w-4 text-[#00B98B] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>

            </div>
          </section>

          <form onSubmit={handleSubmit} className="w-full">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">

              <div className="space-y-8">

                <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
                  <h2 className="text-xl font-extrabold text-[#002d4a] tracking-tight">Preencher o Formulário</h2>

                  <div className="space-y-5">
                    {participantes.map((pt, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end bg-slate-50/50 p-4 rounded-2xl border border-slate-100 relative group">
                        <div className="space-y-2 text-left">
                          <label className="text-xs font-bold text-slate-700 block">
                            Nome do Participante *
                          </label>
                          <input
                            type="text"
                            required
                            value={pt.nome}
                            onChange={e => updateParticipante(idx, 'nome', e.target.value)}
                            placeholder="Ex: Jonas Paulo"
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B98B] focus:ring-1 focus:ring-[#00B98B] bg-white transition-all text-slate-800"
                          />
                        </div>

                        <div className="space-y-2 text-left relative">
                          <label className="text-xs font-bold text-slate-700 block">
                            NIF (opcional)
                          </label>
                          <div className="flex gap-2.5">
                            <input
                              type="text"
                              value={pt.nif}
                              onChange={e => updateParticipante(idx, 'nif', e.target.value)}
                              placeholder="Ex: 123456789LA001"
                              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#00B98B] focus:ring-1 focus:ring-[#00B98B] bg-white transition-all text-slate-800"
                            />
                            {participantes.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeParticipante(idx)}
                                className="h-[52px] w-12 flex items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 transition-colors shrink-0 cursor-pointer"
                              >
                                <Trash2 className="h-5 w-5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={addParticipante}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#00B98B] hover:text-[#00B98B]/80 transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Adicionar Participante</span>
                  </button>
                </section>

                <section className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
                  <h2 className="text-xl font-extrabold text-[#002d4a] tracking-tight">Método de Pagamento</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <button
                      type="button"
                      onClick={() => setPagamento('multicaixa')}
                      className={`flex items-center gap-4 rounded-2xl border-2 p-5 transition-all text-left cursor-pointer relative ${
                        pagamento === 'multicaixa'
                          ? 'border-[#00B98B] bg-[#00B98B]/5'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="h-10 w-10 rounded-xl bg-[#00B98B]/10 flex items-center justify-center text-[#00B98B] shrink-0">
                        <CreditCard className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#002d4a]">Multicaixa Express</p>
                        <p className="text-xs text-slate-400">Pagamento via App</p>
                      </div>
                      {pagamento === 'multicaixa' && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-[#00B98B] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPagamento('referencia')}
                      className={`flex items-center gap-4 rounded-2xl border-2 p-5 transition-all text-left cursor-pointer relative ${
                        pagamento === 'referencia'
                          ? 'border-[#00B98B] bg-[#00B98B]/5'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="h-10 w-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                        <Building className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#002d4a]">Referência</p>
                        <p className="text-xs text-slate-400">Pagamento no ATM</p>
                      </div>
                      {pagamento === 'referencia' && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-[#00B98B] flex items-center justify-center shrink-0">
                          <CheckCircle2 className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </button>

                  </div>
                </section>
              </div>

              <div className="lg:sticky lg:top-24 w-full">
                <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-lg space-y-6 relative overflow-hidden">

                  <img
                    src={iconImg}
                    alt="Reciclagem"
                    className="absolute right-3 top-3 h-24 w-24 object-contain opacity-5 pointer-events-none"
                  />

                  <div className="space-y-4 relative z-10 text-left">
                    <h3 className="text-lg font-extrabold text-[#002d4a] tracking-tight">Resumo do Pedido</h3>

                    <div className="space-y-1 border-b border-slate-100 pb-4">
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">EVENTO</p>
                      <h4 className="text-sm font-extrabold text-[#002d4a] leading-tight">E-Waste Forum Angola 2026</h4>
                    </div>
                  </div>

                  <div className="space-y-3.5 border-b border-slate-100 pb-4 text-left text-sm relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Preço Unitário</span>
                      <span className="font-bold text-[#002d4a]">{pacoteInfo.priceLabel}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Quantidade</span>
                      <span className="font-bold text-[#002d4a]">{participantes.length}x</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-left relative z-10">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">TOTAL</span>
                    <span className="text-2xl font-extrabold text-[#00B98B]">{formatKz(total)}</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#00B98B] text-white font-extrabold rounded-2xl py-4 text-sm hover:bg-[#00B98B]/90 hover:shadow-lg hover:shadow-[#00B98B]/20 active:scale-[0.98] transition-all cursor-pointer relative z-10"
                  >
                    <span>Confirmar Pagamento</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <p className="text-[10px] text-slate-400 text-center leading-relaxed relative z-10">
                    Ao clicar em Confirmar Pagamento, você concorda com nossos Termos de Serviço e Política de Reembolso.
                  </p>

                  <div className="flex items-start gap-2.5 rounded-2xl bg-slate-50 border border-slate-100 p-3.5 text-left relative z-10">
                    <ShieldCheck className="h-4 w-4 text-[#00B98B] shrink-0 mt-0.5" />
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Pagamento seguro. Os seus dados pessoais são processados de forma confidencial e protegida.
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </form>

        </div>
      </div>

    </div>
  )
}
