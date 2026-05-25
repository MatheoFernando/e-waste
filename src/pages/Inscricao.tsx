import React, { useState } from 'react'
import { FileText, CheckCircle2, User, Mail, Phone, Briefcase, ShieldCheck, Ticket, Download } from 'lucide-react'

export default function Inscricao() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    categoria: 'Estudante/Academia',
    organizacao: '',
    formato: 'Presencial',
    acesso: ''
  })
  
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [ticketId, setTicketId] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulated ticket number creation
    const randomNum = Math.floor(100000 + Math.random() * 900000)
    setTicketId(`EWF-2026-${randomNum}`)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
        
        {/* Success Card */}
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-8 shadow-xl text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 h-20 w-20 rounded-full bg-emerald-100/50 blur-xl" />
          
          <div className="h-14 w-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-tertiary">Inscrição Confirmada com Sucesso!</h2>
            <p className="text-sm text-paragraph leading-relaxed">
              Obrigado, <strong className="text-tertiary">{formData.nome}</strong>. O seu lugar está reservado para o maior fórum de e-waste de Angola. Enviámos a credencial e os acessos para <span className="text-secondary underline">{formData.email}</span>.
            </p>
          </div>

          {/* Ticket visualization */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col sm:flex-row text-left">
            {/* Left side details */}
            <div className="p-6 space-y-4 flex-1">
              <div className="space-y-0.5">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Credencial Oficial</span>
                <p className="font-display font-bold text-tertiary text-base">E-Waste Forum Angola</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-400">Participante</p>
                  <p className="font-bold text-slate-750 truncate">{formData.nome}</p>
                </div>
                <div>
                  <p className="text-slate-400">Categoria</p>
                  <p className="font-bold text-slate-750">{formData.categoria}</p>
                </div>
                <div>
                  <p className="text-slate-400">Formato</p>
                  <p className="font-bold text-secondary flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> {formData.formato}
                  </p>
                </div>
                <div>
                  <p className="text-slate-400">ID Credencial</p>
                  <p className="font-mono font-bold text-slate-700">{ticketId}</p>
                </div>
              </div>
            </div>

            {/* Right side mock barcode / QR */}
            <div className="bg-slate-50 border-t sm:border-t-0 sm:border-l border-slate-150 p-6 flex flex-col items-center justify-center shrink-0 w-full sm:w-44 text-center space-y-2">
              <div className="h-24 w-24 bg-slate-900 rounded-xl flex items-center justify-center p-2 text-white border border-slate-950">
                {/* Visual mock of a QR code */}
                <div className="grid grid-cols-5 gap-0.5 w-full h-full opacity-90">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`rounded-sm ${(i * 7 + 13) % 3 === 0 || i % 4 === 0 ? 'bg-white' : 'bg-slate-950'}`} 
                    />
                  ))}
                </div>
              </div>
              <span className="text-[9px] font-mono text-slate-400 tracking-wider">QR CODE DE ENTRADA</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-tertiary text-white hover:bg-slate-800 transition-colors px-5 py-3 text-xs font-bold shadow-md"
            >
              <Ticket className="h-4 w-4" /> Descarregar PDF Credencial
            </button>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-xs font-bold text-slate-500 hover:text-tertiary transition-colors px-4 py-3"
            >
              Fazer novo registo
            </button>
          </div>

        </div>

      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      
      {/* Registration Form container */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <h2 className="text-xl font-extrabold text-tertiary border-b border-slate-100 pb-3 flex items-center gap-2">
          <FileText className="h-5.5 w-5.5 text-secondary" />
          Formulário de Inscrição Oficial
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            {/* Nome Completo */}
            <div className="space-y-2">
              <label htmlFor="nome" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Nome Completo *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  required
                  value={formData.nome}
                  onChange={handleChange}
                  placeholder="Ex: Manuel Kiluanji"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                />
              </div>
            </div>

            {/* Endereço de Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Endereço de E-mail *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Ex: manuel@exemplo.org"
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

            {/* Organizacao / Empresa */}
            <div className="space-y-2">
              <label htmlFor="organizacao" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Organização / Entidade *</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="text"
                  id="organizacao"
                  name="organizacao"
                  required
                  value={formData.organizacao}
                  onChange={handleChange}
                  placeholder="Ex: Universidade Agostinho Neto"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors"
                />
              </div>
            </div>

            {/* Categoria */}
            <div className="space-y-2">
              <label htmlFor="categoria" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Categoria do Participante</label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
              >
                <option value="Estudante/Academia">Estudante / Academia</option>
                <option value="Empresa">Representante de Empresa</option>
                <option value="Governo">Representante de Governo / Município</option>
                <option value="ONG/Ativista">Membro de ONG / Ativista</option>
                <option value="Individual">Participante Individual</option>
              </select>
            </div>

            {/* Formato de Participacao */}
            <div className="space-y-2">
              <label htmlFor="formato" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Formato de Participação</label>
              <select
                id="formato"
                name="formato"
                value={formData.formato}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors bg-white"
              >
                <option value="Presencial">Presencial (Luanda - Talatona)</option>
                <option value="Online">Online (Streaming Digital)</option>
              </select>
            </div>

          </div>

          {/* Requisitos de acessibilidade */}
          <div className="space-y-2">
            <label htmlFor="acesso" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Necessidades Especiais ou Observações (Opcional)</label>
            <textarea
              id="acesso"
              name="acesso"
              rows={3}
              value={formData.acesso}
              onChange={handleChange}
              placeholder="Ex: Restrições de mobilidade física, alergias alimentares ou pedidos específicos para credenciação..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-secondary transition-colors resize-none"
            />
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-150 p-4 text-xs text-slate-500 flex gap-2.5 items-start">
            <ShieldCheck className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
            <p>
              Ao submeter o formulário de inscrição, autoriza o tratamento dos seus dados estritamente para emissão de credenciais, controlo de acessos no fórum e envio de comunicações sobre o evento.
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="bg-secondary text-tertiary font-bold hover:bg-primary transition-all rounded-full px-8 py-3.5 text-sm shadow-md cursor-pointer"
            >
              Submeter Inscrição
            </button>
          </div>

        </form>
      </div>

    </div>
  )
}
