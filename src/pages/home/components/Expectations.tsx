import { Users2, Rocket, Briefcase } from 'lucide-react'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'

export default function Expectations() {
  return (
    <section className="relative bg-gradient-to-r from-slate-900 via-tertiary to-slate-900 py-20 overflow-hidden w-full">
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
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px] text-center space-y-10">
        <div className="space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-primary block">
            Expectativa do Fórum
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Expectativas 2026
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          
          <div className="border border-emerald-500/20 bg-slate-950/40 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:border-emerald-500/40 hover:bg-slate-950/50 transition-all duration-300">
            <div className="w-14 h-14 bg-[#01C18E] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
              <Users2 className="h-6 w-6" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                1.000+
              </span>
              <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                Visitantes
              </span>
            </div>
          </div>

          <div className="border border-emerald-500/20 bg-slate-950/40 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:border-emerald-500/40 hover:bg-slate-950/50 transition-all duration-300">
            <div className="w-14 h-14 bg-[#01C18E] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
              <Rocket className="h-6 w-6" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                40+
              </span>
              <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                Startups
              </span>
            </div>
          </div>

          <div className="border border-emerald-500/20 bg-slate-950/40 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:border-emerald-500/40 hover:bg-slate-950/50 transition-all duration-300">
            <div className="w-14 h-14 bg-[#01C18E] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
              <Briefcase className="h-6 w-6" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-extrabold text-white">
                50+
              </span>
              <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                Empresas
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
