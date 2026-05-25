import React, { useState } from 'react'
import { Lightbulb, CheckCircle2, User, Mail, Phone, Tag, ShieldCheck, ArrowRight, Video } from 'lucide-react'

export default function SubmeterIdeia() {
  const [formData, setFormData] = useState({
    projeto: '',
    autor: '',
    email: '',
    telefone: '',
    provincia: 'Luanda',
    equipa: '2-3 Pessoas',
    problema: '',
    solucao: '',
    impacto: '',
    pitchLink: ''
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

  const provincias = [
    'Luanda', 'Benguela', 'Huambo', 'Cabinda', 'Huíla', 'Namibe', 
    'Uíge', 'Cuanza Sul', 'Malanje', 'Zaire', 'Lunda Norte', 'Lunda Sul',
    'Moxico', 'Bié', 'Cuando Cubango', 'Cunene', 'Bengo', 'Cuanza Norte'
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <h2 className="text-xl font-extrabold text-tertiary border-b border-slate-100 pb-3 flex items-center gap-2">
          <Lightbulb className="h-5.5 w-5.5 text-secondary" />
          Formulário de Candidatura - Prémio E-Inovação
        </h2>

        {isSuccess ? (
          <div className="rounded-3xl bg-emerald-50 border border-emerald-250 p-8 text-center space-y-4">
            <span className="h-12 w-12 bg-emerald-100 border border-emerald-200 rounded-full flex items-center justify-center text-emerald-600 mx-auto font-bold text-lg">✓</span>
            <h3 className="font-display font-bold text-tertiary text-lg">Ideia Submetida com Sucesso!</h3>
            <p className="text-sm text-paragraph leading-relaxed max-w-xl mx-auto">
              A candidatura do projeto <strong className="text-tertiary">"{formData.projeto}"</strong> foi registada na base de dados oficial. A comissão científica analisará as respostas. Enviaremos uma notificação formal sobre o estado de seleção do painel até dia <strong className="text-tertiary">22 de Maio de 2026</strong> para o e-mail <span className="text-secondary underline">{formData.email}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              
              {/* Nome do Projeto */}
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="projeto" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Nome do Projeto / Ideia *</label>
                <div className="relative">
                  <Lightbulb className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    id="projeto"
                    name="projeto"
                    required
                    value={formData.projeto}
                    onChange={handleChange}
                    placeholder="Ex: E-Lixo Posto Express"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              {/* Autor Principal */}
              <div className="space-y-2">
                <label htmlFor="autor" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Nome do Autor Principal *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="text"
                    id="autor"
                    name="autor"
                    required
                    value={formData.autor}
                    onChange={handleChange}
                    placeholder="Ex: Edivaldo dos Santos"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              {/* Provincia */}
              <div className="space-y-2">
                <label htmlFor="provincia" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Província *</label>
                <select
                  id="provincia"
                  name="provincia"
                  value={formData.provincia}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
                >
                  {provincias.map((prov) => (
                    <option key={prov} value={prov}>{prov}</option>
                  ))}
                </select>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">E-mail de Contacto *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Ex: edivaldo@exemplo.org"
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

              {/* Tamanho da Equipa */}
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="equipa" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Tamanho da Equipa</label>
                <select
                  id="equipa"
                  name="equipa"
                  value={formData.equipa}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
                >
                  <option value="Individual">Individual (Apenas Eu)</option>
                  <option value="2-3 Pessoas">Equipa Pequena (2 a 3 pessoas)</option>
                  <option value="4+ Pessoas">Equipa Média / Grande (4 ou mais pessoas)</option>
                </select>
              </div>

            </div>

            {/* Problema a resolver */}
            <div className="space-y-2">
              <label htmlFor="problema" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Qual o Problema de E-Waste que Visa Resolver? *</label>
              <textarea
                id="problema"
                name="problema"
                rows={3}
                required
                value={formData.problema}
                onChange={handleChange}
                placeholder="Ex: O descarte informal de baterias de telemóveis no município de Cacuaco que contamina águas subterrâneas..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
              />
            </div>

            {/* Proposta de Solucao */}
            <div className="space-y-2">
              <label htmlFor="solucao" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Descreva a sua Solução Inovadora *</label>
              <textarea
                id="solucao"
                name="solucao"
                rows={4}
                required
                value={formData.solucao}
                onChange={handleChange}
                placeholder="Explique o funcionamento do vosso modelo de negócio, logística ou tecnologia ecológica..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
              />
            </div>

            {/* Impacto ecológico */}
            <div className="space-y-2">
              <label htmlFor="impacto" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Impacto Ambiental Esperado *</label>
              <input
                type="text"
                id="impacto"
                name="impacto"
                required
                value={formData.impacto}
                onChange={handleChange}
                placeholder="Ex: Recolher 150 kg de baterias por mês nos primeiros seis meses e neutralizar contaminantes."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
              />
            </div>

            {/* Pitch deck / Link */}
            <div className="space-y-2">
              <label htmlFor="pitchLink" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Link para Pitch Deck ou Vídeo demonstrativo (Opcional)</label>
              <div className="relative">
                <Video className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="url"
                  id="pitchLink"
                  name="pitchLink"
                  value={formData.pitchLink}
                  onChange={handleChange}
                  placeholder="Ex: https://drive.google.com/... ou link YouTube"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-150 p-4 text-xs text-slate-500 flex gap-2.5 items-start">
              <ShieldCheck className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
              <p>
                Os direitos de propriedade intelectual mantêm-se totalmente associados aos autores originais das ideias. O júri assina acordos formais de confidencialidade antes do início do escrutínio científico.
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="bg-secondary text-tertiary font-bold hover:bg-primary transition-all rounded-full px-8 py-3.5 text-sm shadow-md cursor-pointer flex items-center gap-1.5"
              >
                Submeter Candidatura de Ideia
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </form>
        )}
      </div>

    </div>
  )
}
