import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import sobreforumImg from '@/assets/sobreforum.jpg'

export default function TargetAudience() {
  const targetItems = [
    'Governo & Reguladores',
    'Empresas & Indústria',
    'Startups & Inovadores',
    'Academia & Universidades',
    'Investidores',
    'ONGs Ambientais'
  ]

  return (
    <section className="relative bg-[#002d4a] py-24 overflow-hidden w-full text-white">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with modern rounded corners */}
          <div className="lg:col-span-6 relative flex justify-center h-full">
            <div className="relative max-w-md sm:max-w-lg lg:max-w-none w-full h-full min-h-[380px] sm:min-h-[460px]">
              <img 
                src={sobreforumImg} 
                alt="Conferência E-Waste Forum" 
                className="rounded-[36px] w-full h-full min-h-[380px] sm:min-h-[460px] object-cover shadow-2xl border border-white/5"
              />
            </div>
          </div>

          {/* Right Column: Title, description, and list items inside capsule elements */}
          <div className="lg:col-span-6 space-y-7 text-left">
            <div className="space-y-2">
              <span className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-primary block">
                Público-Alvo
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                Quem deve Participar?
              </h2>
            </div>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              Oferecemos uma experiência completa de imersão na economia circular para todos os participantes.
            </p>

            <div className="flex flex-col gap-3.5 w-full">
              {targetItems.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-sm text-slate-200 hover:bg-white/10 hover:border-white/15 transition-all duration-300"
                >
                  <span className="w-5 h-5 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 text-[10px] font-extrabold">
                    ✓
                  </span>
                  <span className="font-medium tracking-wide">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 text-left">
              <Link
                to="/inscricao"
                className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary/95 text-tertiary font-bold px-8 py-4 shadow-lg shadow-primary/10 hover:shadow-primary/25 transition-all hover:-translate-y-0.5 cursor-pointer text-sm w-fit"
              >
                <span>Inscrever-se para participar</span>
                <ChevronRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
