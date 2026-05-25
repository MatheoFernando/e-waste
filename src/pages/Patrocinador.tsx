import React, { useState } from 'react'
import { Gift, ShieldCheck, Mail, Phone, Building, ArrowRight, Star, Award, Zap } from 'lucide-react'

export default function Patrocinador() {
  const [formData, setFormData] = useState({
    empresa: '',
    representante: '',
    email: '',
    telefone: '',
    nivel: 'Platina',
    mensagem: ''
  })
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSuccess(true)
  }

  const tiers = [
    {
      name: 'Platina',
      price: '5.000.000 Kz',
      color: 'border-cyan-300 bg-cyan-50/5 text-cyan-600',
      icon: Star,
      perks: [
        'Logo em destaque gigante no palco principal',
        'Espaço de exposição premium de 24m²',
        'Palestra individual de 20 min na agenda oficial',
        '10 Passes VIP de Acesso Total e Jantar de Gala',
        'Entrevista exclusiva no canal de streaming do fórum'
      ]
    },
    {
      name: 'Ouro',
      price: '3.000.000 Kz',
      color: 'border-amber-300 bg-amber-50/5 text-amber-600',
      icon: Award,
      perks: [
        'Logo em destaque no palco e materiais impressos',
        'Espaço de exposição no pavilhão de 12m²',
        'Participação num painel de debate temático',
        '6 Passes VIP de Acesso Total',
        'Logótipo em destaque na newsletter e site oficial'
      ]
    },
    {
      name: 'Prata',
      price: '1.500.000 Kz',
      color: 'border-slate-300 bg-slate-50/5 text-slate-655',
      icon: ShieldCheck,
      perks: [
        'Logo em materiais promocionais secundários',
        'Espaço de exposição de 6m² no pavilhão A',
        'Menção oficial durante as notas de encerramento',
        '3 Passes VIP de Acesso Total',
        'Logótipo visível no painel geral de parceiros'
      ]
    }
  ]

  return (
    <div className="space-y-24 py-16">
      
      {/* 1. Sponsor Levels Overview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <h2 className="text-2xl font-extrabold text-tertiary text-center">Níveis de Parceria Estratégica</h2>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier, idx) => {
            const Icon = tier.icon
            return (
              <div 
                key={idx}
                className={`rounded-3xl border p-6 flex flex-col justify-between h-full bg-white shadow-sm hover:shadow-md transition-all ${tier.color}`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="font-display font-extrabold text-lg text-tertiary uppercase tracking-wider">{tier.name}</span>
                    <Icon className="h-6 w-6" />
                  </div>
                  
                  <div>
                    <span className="text-2xl font-extrabold text-tertiary">{tier.price}</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">CONTRIBUIÇÃO ANUAL ÚNICA</span>
                  </div>

                  <ul className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-655 leading-relaxed">
                    {tier.perks.map((perk, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0 mt-1.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 2. Lead Capture Form Container */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-tertiary border-b border-slate-100 pb-3 flex items-center gap-2">
            <Gift className="h-5.5 w-5.5 text-secondary" />
            Manifestação de Interesse para Patrocínio
          </h2>

          {isSuccess ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-250 p-6 text-center space-y-3">
              <span className="h-10 w-10 bg-emerald-100 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 mx-auto font-bold text-sm">✓</span>
              <h3 className="font-display font-bold text-tertiary text-base">Pedido Enviado com Sucesso!</h3>
              <p className="text-xs text-paragraph leading-relaxed">
                Agradecemos o vosso interesse no **E-Waste Forum Angola 2026**. O nosso gestor de relações corporativas entrará em contacto direto com o representante <strong className="text-tertiary">{formData.representante}</strong> via e-mail ou telefone nas próximas 24 horas úteis.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                
                {/* Nome da Empresa */}
                <div className="space-y-2">
                  <label htmlFor="empresa" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Nome da Empresa / Entidade *</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      required
                      value={formData.empresa}
                      onChange={handleChange}
                      placeholder="Ex: Empresa Telecomunicações Lda"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                {/* Pessoa de Contacto */}
                <div className="space-y-2">
                  <label htmlFor="representante" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Pessoa de Contacto *</label>
                  <div className="relative">
                    <Star className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="text"
                      id="representante"
                      name="representante"
                      required
                      value={formData.representante}
                      onChange={handleChange}
                      placeholder="Ex: Dra. Sandra Bastos"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                {/* Email Corporativo */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">E-mail Corporativo *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Ex: parcerias@empresa.co.ao"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                {/* Telefone corporativo */}
                <div className="space-y-2">
                  <label htmlFor="telefone" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Telefone de Contacto *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      required
                      value={formData.telefone}
                      onChange={handleChange}
                      placeholder="Ex: +244 923 000 000"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                {/* Nível de Patrocínio */}
                <div className="space-y-2 sm:col-span-2">
                  <label htmlFor="nivel" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Nível de Patrocínio de Interesse</label>
                  <select
                    id="nivel"
                    name="nivel"
                    value={formData.nivel}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
                  >
                    <option value="Platina">Nível Platina - 5.000.000 Kz</option>
                    <option value="Ouro">Nível Ouro - 3.000.000 Kz</option>
                    <option value="Prata">Nível Prata - 1.500.000 Kz</option>
                    <option value="Bronze">Apoio Local / Co-patrocinador</option>
                  </select>
                </div>

              </div>

              {/* Objetivos adicionais */}
              <div className="space-y-2">
                <label htmlFor="mensagem" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Objetivos ou Perguntas</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={4}
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Descreva brevemente as metas de relações públicas ou questões organizacionais da vossa empresa..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-secondary text-tertiary font-bold hover:bg-primary transition-all rounded-full px-8 py-3.5 text-sm shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  Enviar Manifestação de Interesse
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

            </form>
          )}
        </div>
      </section>

    </div>
  )
}
