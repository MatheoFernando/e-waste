import { Link } from 'react-router-dom'
import { CheckSquare, FileText, Lightbulb, Paperclip, ChevronRight } from 'lucide-react'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'

export default function SubmissionRequirements() {
  const requirements = [
    {
      icon: CheckSquare,
      title: 'Canal Oficial',
      desc: 'A candidatura deve ser submetida através do formulário oficial dentro dos prazos.'
    },
    {
      icon: FileText,
      title: 'Descrição do Problema',
      desc: 'Obrigatório o preenchimento da descrição detalhada do problema (Mín. 200 palavras).'
    },
    {
      icon: Lightbulb,
      title: 'Solução Proposta',
      desc: 'Obrigatório o preenchimento detalhado da solução inovadora proposta.'
    },
    {
      icon: Paperclip,
      title: 'Proposta Técnica',
      desc: 'Recomendado o anexo de um ficheiro PDF com a proposta técnica (Opcional).'
    }
  ]

  return (
    <div className="w-full">
      
      {/* 1. Deep Blue section for requirements */}
      <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-[#002D4A] text-white relative overflow-hidden border-b border-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
              INSCRIÇÃO
            </span>
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Requisitos de Submissão
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              Para que a sua candidatura seja válida, certifique-se de cumprir todos os pontos obrigatórios abaixo.
            </p>
          </div>

          {/* Right Column: 2x2 grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {requirements.map((req, idx) => {
              const Icon = req.icon
              return (
                <div 
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-3 hover:bg-white/10 hover:border-white/15 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#00B98B]/20 flex items-center justify-center text-[#00B98B]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">{req.title}</h4>
                  <p className="text-xs text-slate-300 font-light leading-relaxed">{req.desc}</p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* 2. Full-bleed Concluding CTA Section */}
      <section 
        style={{ background: 'linear-gradient(106.74deg, #003156 13.87%, #00B98B 98.68%)' }}
        className="py-24 w-full px-6 md:px-12 lg:px-[115px] relative overflow-hidden text-white text-center"
      >
        <img 
          src={leftCard} 
          alt="Circuit Left" 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.08] pointer-events-none mix-blend-screen" 
        />
        <img 
          src={rightCard} 
          alt="Circuit Right" 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.08] pointer-events-none mix-blend-screen" 
        />

        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Pronto para mudar o futuro?
          </h3>

          <div className="pt-4 flex flex-col items-center gap-3">
            <Link
              to="/submeter-ideia"
              className="inline-flex items-center gap-2 rounded-full bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold px-8 py-4 shadow-lg shadow-secondary/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm justify-center w-full sm:w-auto"
            >
              <span>Submeter Minha Ideia Agora</span>
              <ChevronRight className="h-4.5 w-4.5 text-white" />
            </Link>
            
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-200 opacity-90 mt-2 block">
              PRAZO FINAL: 30 DE SETEMBRO 2026
            </span>
          </div>
        </div>
      </section>

    </div>
  )
}
