import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import tdaImg from '@/assets/tda.png'
import unitelImg from '@/assets/logounitel.png'
import fisioImg from '@/assets/logofisio.png'
import zapImg from '@/assets/logozap.png'
import bfaImg from '@/assets/bfa.png'
import domImg from '@/assets/dom.png'

interface SponsorsProps {
  showTopOnly?: boolean
  showBottomOnly?: boolean
}

export default function Sponsors({ showTopOnly = false, showBottomOnly = false }: SponsorsProps) {
  if (showTopOnly) {
    return (
      <section className="bg-white py-8 border-b border-slate-100 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6 shrink-0 w-full md:w-auto justify-center md:justify-start">
            <span className="font-display font-extrabold text-lg text-tertiary tracking-tight uppercase">
              Organizações de Apoio
            </span>
            <div className="h-8 w-[1px] bg-slate-200 hidden md:block" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 flex-1">
            <img src={tdaImg} alt="TDA" className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={unitelImg} alt="Unitel" className="h-8 sm:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={fisioImg} alt="Fisio Quintas" className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={zapImg} alt="Zap" className="h-8 sm:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300" />
          </div>
        </div>
      </section>
    )
  }

  if (showBottomOnly) {
    return (
      <section className="bg-white py-16 border-t border-slate-150 w-full">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8 space-y-2">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight leading-none">
                Empresas confirmadas
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <p className="text-xs sm:text-sm text-paragraph leading-relaxed max-w-sm text-left lg:text-right">
                Destaque-se dos seus concorrentes tornando-se patrocinador e posicionando sua marca diretamente diante de um público altamente segmentado.
              </p>
              <Link 
                to="/patrocinador"
                className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-full px-6 py-3 text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-md w-fit"
              >
                <span>Torne-se um Patrocinador</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 pt-6">
            <img src={tdaImg} alt="TDA" className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={unitelImg} alt="Unitel" className="h-8 sm:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={fisioImg} alt="Fisio" className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={zapImg} alt="Zap" className="h-8 sm:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={bfaImg} alt="BFA" className="h-8 sm:h-10 w-auto object-contain hover:scale-105 transition-transform duration-300" />
            <img src={domImg} alt="DOM" className="h-10 sm:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300" />
          </div>
        </div>
      </section>
    )
  }

  return null
}
