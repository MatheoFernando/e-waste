import React, { useState } from 'react'
import { Briefcase, ArrowRight, ShieldCheck, Mail, Phone, Building, Info, Star } from 'lucide-react'

export default function Expositor() {
  const [formData, setFormData] = useState({
    empresa: '',
    representante: '',
    email: '',
    telefone: '',
    espaco: 'Clássico',
    produtos: '',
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

  const boothOptions = [
    {
      name: 'Stand Clássico',
      size: '6 m²',
      price: '400.000 Kz',
      desc: 'Ideal para startups inovadoras de reciclagem, projetos municipais ou pequenas ONGs de sensibilização ambiental.',
      perks: [
        'Painéis divisórios estruturados e carpete cinza',
        '1 Balcão de atendimento com duas banquetas',
        'Ponto de alimentação elétrica de 220V',
        'Logotipo no catálogo oficial de expositores',
        '2 Credenciais oficiais de expositor'
      ]
    },
    {
      name: 'Stand Premium',
      size: '12 m²',
      price: '750.000 Kz',
      desc: 'Recomendado para grandes importadores de eletrónicos, operadoras e empresas de processamento industrial.',
      perks: [
        'Painéis de parede premium personalizáveis',
        'Balcão de recepção, mesa redonda com 3 cadeiras',
        'Iluminação dedicada de halogéneo',
        'Suporte de ecrã LCD e folheto promocional',
        '4 Credenciais oficiais de expositor'
      ]
    }
  ]

  return (
    <div className="space-y-24 py-16">
      
      {/* 1. Stand Packages details */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <h2 className="text-2xl font-extrabold text-tertiary text-center">Tipos de Espaços Disponíveis</h2>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {boothOptions.map((booth, idx) => (
            <div 
              key={idx}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between h-full"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-tertiary">{booth.name}</h3>
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-0.5">ÁREA: {booth.size}</p>
                  </div>
                  <span className="text-xl font-extrabold text-tertiary bg-slate-50 px-3.5 py-1.5 rounded-2xl border border-slate-150">{booth.price}</span>
                </div>

                <p className="text-xs text-paragraph leading-relaxed">{booth.desc}</p>

                <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-655 leading-relaxed">
                  {booth.perks.map((perk, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-slate-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0 mt-1.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Exhibition Lead Form */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-tertiary border-b border-slate-100 pb-3 flex items-center gap-2">
            <Briefcase className="h-5.5 w-5.5 text-secondary" />
            Formulário de Candidatura para Expositor
          </h2>

          {isSuccess ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-250 p-6 text-center space-y-3">
              <span className="h-10 w-10 bg-emerald-100 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 mx-auto font-bold text-sm">✓</span>
              <h3 className="font-display font-bold text-tertiary text-base">Pedido de Stand Submetido!</h3>
              <p className="text-xs text-paragraph leading-relaxed">
                Registámos o vosso pedido para o <strong className="text-tertiary">{formData.espaco}</strong>. A nossa equipa de apoio ao expositor enviará o layout da planta física e os termos contratuais para <span className="text-secondary underline">{formData.email}</span> em breve.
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
                      placeholder="Ex: Reciclagem Verde Luanda"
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
                      placeholder="Ex: Mateos Agostinho"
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
                      placeholder="Ex: stands@reciclagemverde.ao"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                    />
                  </div>
                </div>

                {/* Contacto Telefonico */}
                <div className="space-y-2">
                  <label htmlFor="telefone" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Contacto Telefónico *</label>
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

                {/* Tipo de Espaco */}
                <div className="space-y-2 sm:col-span-2">
                  <label htmlFor="espaco" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Opção de Stand</label>
                  <select
                    id="espaco"
                    name="espaco"
                    value={formData.espaco}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
                  >
                    <option value="Clássico">Stand Clássico - 6m² (400.000 Kz)</option>
                    <option value="Premium">Stand Premium - 12m² (750.000 Kz)</option>
                    <option value="ApenasEspaco">Apenas Espaço Físico (Planta Aberta)</option>
                  </select>
                </div>

              </div>

              {/* Tecnologias a exibir */}
              <div className="space-y-2">
                <label htmlFor="produtos" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Equipamentos ou Soluções a Exibir *</label>
                <input
                  type="text"
                  id="produtos"
                  name="produtos"
                  required
                  value={formData.produtos}
                  onChange={handleChange}
                  placeholder="Ex: Protótipo de prensa eletrónica, computadores restaurados, cartazes de ecologia..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                />
              </div>

              {/* Descricao adicional */}
              <div className="space-y-2">
                <label htmlFor="mensagem" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Detalhes da Exposição (Opcional)</label>
                <textarea
                  id="mensagem"
                  name="mensagem"
                  rows={3}
                  value={formData.mensagem}
                  onChange={handleChange}
                  placeholder="Indique se necessita de tomadas adicionais, suporte de ecrãs ou infraestrutura de internet reforçada..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
                />
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-150 p-4 text-xs text-slate-500 flex gap-2.5 items-start">
                <Info className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <p>
                  As reservas de stands estão sujeitas à capacidade física útil do pavilhão B. As empresas parceiras terão prioridade de alocação de stands premium até à data limite de 10 de Maio de 2026.
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="bg-secondary text-tertiary font-bold hover:bg-primary transition-all rounded-full px-8 py-3.5 text-sm shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  Solicitar Reserva de Stand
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
