import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Users2 } from 'lucide-react'
import sobreforumImg from '@/assets/sobreforum.jpg'

export default function About() {
  return (
    <section id="sobre" className="mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px] py-20 bg-slate-50">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary block">
            Sobre o Fórum
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight leading-tight">
            O que é o E-Waste Forum Angola?
          </h2>
          <p className="text-sm sm:text-base text-paragraph leading-relaxed">
            O E-Waste Forum Angola é um evento nacional que reúne governo, empresas, startups e investidores para promover soluções sustentáveis e economia circular. Focamos no desafio crescente dos resíduos eletrónicos e como transformá-los em oportunidades económicas.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-200/60 pt-8">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#01C18E]/10 rounded-full flex items-center justify-center text-[#01C18E] shrink-0">
                <Users2 className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tertiary">Conferências</span>
                <span className="text-xs text-slate-500">Debates com especialistas</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#01C18E]/10 rounded-full flex items-center justify-center text-[#01C18E] shrink-0">
                <Users2 className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tertiary">Exposição</span>
                <span className="text-xs text-slate-500">Showcase de tecnologias</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#01C18E]/10 rounded-full flex items-center justify-center text-[#01C18E] shrink-0">
                <Users2 className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tertiary">Networking</span>
                <span className="text-xs text-slate-500">Conecte-se com líderes</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#01C18E]/10 rounded-full flex items-center justify-center text-[#01C18E] shrink-0">
                <Users2 className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-tertiary">Concurso</span>
                <span className="text-xs text-slate-500">Prémios para inovação</span>
              </div>
            </div>

          </div>

          <div className="pt-4">
            <Link
              to="/inscricao"
              className="inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary/90 text-white font-bold px-6 py-3.5 shadow-md transition-all hover:-translate-y-0.5 cursor-pointer text-sm"
            >
              <span>Saber mais</span>
              <ChevronRight className="h-4.5 w-4.5 text-white" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative flex justify-center">
          <div className="relative max-w-md sm:max-w-lg lg:max-w-none w-full">
            <img 
              src={sobreforumImg} 
              alt="Conferência E-Waste Forum" 
              className="rounded-[32px] w-full h-[380px] sm:h-[450px] object-cover shadow-2xl border border-slate-100"
            />
            <div className="absolute -bottom-6 -left-2 sm:-left-6 max-w-[280px] bg-secondary p-6 rounded-3xl shadow-xl text-white font-bold text-xs sm:text-sm leading-relaxed border border-emerald-400/20">
              &ldquo;A economia circular representa uma oportunidade estratégica para Angola&rdquo;
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
