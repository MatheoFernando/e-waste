import { Link } from 'react-router-dom'
import { ChevronRight, Target, Users2 } from 'lucide-react'
import heroImg from '@/assets/hero.png'

export default function About() {
  return (
    <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-white">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top block: image and about text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: hero.png photo container */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative max-w-md sm:max-w-lg lg:max-w-none w-full">
              <img 
                src={heroImg} 
                alt="Sustainable Ideas Contest" 
                className="rounded-[32px] w-full h-[360px] sm:h-[430px] object-cover shadow-2xl border border-slate-100"
              />
            </div>
          </div>

          {/* Right Column: details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
              CONCURSO
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight leading-tight">
              Sobre o Curso
            </h2>
            
            <p className="text-sm sm:text-base text-paragraph leading-relaxed font-light">
              O Concurso de Ideias Sustentáveis do E-Waste Forum Angola 2026 é uma plataforma de aceleração para projetos que visam mitigar o impacto ambiental dos resíduos elétricos e eletrónicos (REEE).
            </p>
            <p className="text-sm sm:text-base text-paragraph leading-relaxed font-light">
              Buscamos propostas que integrem a economia circular, desde a logística reversa até a criação de novos produtos a partir de componentes reciclados, promovendo o empreendedorismo local e a sustentabilidade.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 flex flex-col gap-2 items-start text-left">
                <div className="w-8 h-8 rounded-lg bg-[#00B98B]/10 flex items-center justify-center text-[#00B98B]">
                  <Target className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-tertiary">Originalidade</h4>
                  <p className="text-[11px] text-slate-500 font-medium">Ideias disruptivas e únicas.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 flex flex-col gap-2 items-start text-left">
                <div className="w-8 h-8 rounded-lg bg-[#00B98B]/10 flex items-center justify-center text-[#00B98B]">
                  <Users2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-tertiary">Impacto Social</h4>
                  <p className="text-[11px] text-slate-500 font-medium">Benefícios para a comunidade.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/submeter-ideia"
                className="inline-flex items-center gap-2 rounded-full bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold px-6 py-3.5 shadow-md transition-all hover:-translate-y-0.5 cursor-pointer text-sm"
              >
                <span>Inscreva-se para participar</span>
                <ChevronRight className="h-4.5 w-4.5 text-white" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom row: Perfil dos Participantes */}
        <div className="border-t border-slate-200/60 pt-16 text-left space-y-6">
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-tertiary tracking-tight leading-tight">
            Perfil dos Participantes
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm sm:text-base text-paragraph leading-relaxed font-light">
            <p>
              Buscamos propostas que integrem a economia circular, desde a logística reversa até a criação de novos produtos a partir de componentes reciclados, promovendo o empreendedorismo local e a sustentabilidade.
            </p>
            <p>
              O Concurso de Ideias Sustentáveis do E-Waste Forum Angola 2026 é uma plataforma de aceleração para projetos que visam mitigar o impacto ambiental dos resíduos elétricos e eletrónicos (REEE).
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
