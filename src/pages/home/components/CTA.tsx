import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'

export default function CTA() {
  return (
    <section 
      style={{ background: 'linear-gradient(106.74deg, #003156 13.87%, #00B98B 98.68%)' }}
      className="relative py-24 overflow-hidden w-full text-white"
    >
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
      
      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-12 text-center space-y-8">
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Não fique de fora da transformação sustentável
        </h2>
        
        <p className="max-w-2xl text-xs sm:text-sm md:text-base text-slate-200/80 leading-relaxed font-light mx-auto">
          Junte-se aos principais players do mercado e lidere o futuro da economia circular em Angola. Inscrições abertas para o lote final.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Link
            to="/inscricao"
            className="inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-4 shadow-lg shadow-secondary/20 hover:shadow-secondary/35 transition-all hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
          >
            <span>Garantir vaga agora</span>
            <ChevronRight className="h-4.5 w-4.5 text-white" />
          </Link>
          <Link
            to="/expositor"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 hover:border-white/40 text-white font-semibold px-8 py-4 transition-all backdrop-blur hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
          >
            <span>Ser expositor</span>
            <ChevronRight className="h-4.5 w-4.5 text-white" />
          </Link>
        </div>
      </div>
    </section>
  )
}
