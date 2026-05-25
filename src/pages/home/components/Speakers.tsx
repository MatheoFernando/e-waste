import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'
import pauloJorgeImg from '@/assets/paulo george.jpg'
import pauloJorge2Img from '@/assets/paulo george2.png'
import oroconImg from '@/assets/orocon.png'
import expositores400Img from '@/assets/400expositores.jpg'
import feiraComercialImg from '@/assets/feiracomercial.jpg'
import profCorporateImg from '@/assets/professorcorporate.jpg'

export default function Speakers() {
  return (
    <section className="relative bg-gradient-to-r from-slate-900 via-tertiary to-slate-900 py-20 overflow-hidden w-full text-white">
      <img 
        src={leftCard} 
        alt="Circuit Left" 
        className="absolute left-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-10 pointer-events-none mix-blend-screen" 
      />
      <img 
        src={rightCard} 
        alt="Circuit Right" 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-10 pointer-events-none mix-blend-screen" 
      />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-2 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary block">
              Oradores (Speakers)
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none">
              Anunciando os nossos primeiros membros e <span className="text-primary">Palestrantes 2026</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm text-left lg:text-right">
              Conheça e aprenda com mentes líderes do setor e aproveite a expertise de líderes de pensamento e especialistas.
            </p>
            <Link 
              to="/oradores"
              className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-full px-6 py-2.5 text-xs shadow-md inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <span>Ver todos</span>
              <ChevronRight className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          <div className="bg-slate-950/45 border border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 relative items-center">
            <div className="border-[3px] border-white/10 rounded-2xl p-1.5 shrink-0 bg-slate-900/50">
              <img src={pauloJorgeImg} alt="Paulo Jorge" className="h-32 w-32 rounded-xl object-cover" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg font-bold text-primary">Paulo Jorge</h3>
              <span className="text-xs text-slate-400 font-medium block">CEO, E-Waste Forum</span>
              <p className="text-[11px] text-slate-300 leading-relaxed mt-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type.
              </p>
            </div>
            <img src={oroconImg} alt="Orocon" className="absolute top-6 right-6 w-12 h-12 object-contain bg-white rounded-full p-1 shadow-md" />
          </div>

          <div className="bg-slate-950/45 border border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 relative items-center">
            <div className="border-[3px] border-white/10 rounded-2xl p-1.5 shrink-0 bg-slate-900/50">
              <img src={pauloJorge2Img} alt="Paulo Jorge" className="h-32 w-32 rounded-xl object-cover" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-lg font-bold text-primary">Paulo Jorge</h3>
              <span className="text-xs text-slate-400 font-medium block">CEO, E-Waste Forum</span>
              <p className="text-[11px] text-slate-300 leading-relaxed mt-4">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type.
              </p>
            </div>
            <img src={oroconImg} alt="Orocon" className="absolute top-6 right-6 w-12 h-12 object-contain bg-white rounded-full p-1 shadow-md" />
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="relative rounded-[28px] overflow-hidden group shadow-lg h-72 sm:h-80 md:h-[340px] border border-slate-800">
            <img src={expositores400Img} alt="Mais de 400 expositores" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                Mais de 400 expositores
              </h4>
            </div>
          </div>

          <div className="relative rounded-[28px] overflow-hidden group shadow-lg h-72 sm:h-80 md:h-[340px] border border-slate-800">
            <img src={feiraComercialImg} alt="Feira comercial gratuita" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                Feira comercial gratuita
              </h4>
            </div>
          </div>

          <div className="relative rounded-[28px] overflow-hidden group shadow-lg h-72 sm:h-80 md:h-[340px] border border-slate-800">
            <img src={profCorporateImg} alt="Conferência Oradores" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                Conferência Oradores
              </h4>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
