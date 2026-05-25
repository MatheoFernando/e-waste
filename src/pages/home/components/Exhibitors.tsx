import { Link } from 'react-router-dom'
import { ChevronRight, Building2 } from 'lucide-react'

export default function Exhibitors() {
  return (
    <section className="bg-slate-50 py-20 w-full border-y border-slate-200/55">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-2 text-left">
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary block">
              Selecionar Pacote
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight">
              Ser Expositor
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <p className="text-sm text-paragraph leading-relaxed max-w-sm text-left lg:text-right">
              Junte-se aos líderes da economia circular e gestão de resíduos eletrónicos em Angola. Posicione a sua marca na vanguarda da sustentabilidade tecnológica.
            </p>
            <Link 
              to="/expositor"
              className="bg-secondary hover:bg-secondary/95 text-white font-bold rounded-full px-6 py-3 text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-md transition-colors"
            >
              <span>Saber mais</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          
          <div className="bg-white rounded-[32px] p-8 border border-slate-250 shadow-sm flex flex-col justify-between relative hover:shadow-md transition-all duration-300">
            <div>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-550 mb-6 shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-tertiary mb-2">Standard 9m²</h3>
              <p className="text-xs text-slate-450 mb-6 leading-relaxed">
                Ideal para startups e pequenas empresas de consultoria.
              </p>
              <div className="space-y-3 pt-2 text-left">
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Feira Comercial
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Conferências Gerais
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Networking Geral
                </span>
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold text-tertiary mt-8 mb-6 block text-left">
                1.800.000 KZ
              </span>
              <Link 
                to="/inscricao"
                className="flex items-center justify-center gap-2 rounded-full border border-secondary text-secondary hover:bg-secondary/5 transition-all font-bold py-3 text-xs w-full cursor-pointer"
              >
                <span>Solicitar Pacote</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 border-2 border-secondary shadow-md flex flex-col justify-between relative hover:shadow-lg transition-all duration-300 z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-tertiary text-white text-[9px] font-extrabold px-4 py-1.5 rounded-full tracking-widest uppercase shrink-0 whitespace-nowrap">
              Mais Exclusivo
            </div>
            <div>
              <div className="w-12 h-12 bg-secondary/15 rounded-2xl flex items-center justify-center text-secondary mb-6 shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-tertiary mb-2">Intermédio 18m²</h3>
              <p className="text-xs text-slate-450 mb-6 leading-relaxed">
                Espaço versátil para demonstrações e networking ativo.
              </p>
              <div className="space-y-3 pt-2 text-left">
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  2 Passes VIP
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Lounge para reuniões
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Wifi dedicado
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Mobiliário incluso
                </span>
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold text-tertiary mt-8 mb-6 block text-left">
                3.500.000 KZ
              </span>
              <Link 
                to="/inscricao"
                className="flex items-center justify-center gap-2 rounded-full bg-secondary text-white hover:bg-secondary/95 hover:shadow-lg shadow-secondary/10 transition-all font-bold py-3 text-xs w-full cursor-pointer"
              >
                <span>Solicitar Pacote</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-[32px] p-8 border border-slate-250 shadow-sm flex flex-col justify-between relative hover:shadow-md transition-all duration-300">
            <div>
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-550 mb-6 shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-tertiary mb-2">Premium 36m² Ilha</h3>
              <p className="text-xs text-slate-450 mb-6 leading-relaxed">
                Posicionamento de autoridade com visibilidade 360°.
              </p>
              <div className="space-y-3 pt-2 text-left">
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Localização central
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Design customizado
                </span>
                <span className="flex items-center gap-2.5 text-xs font-semibold text-paragraph">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Apoio técnico 24/7
                </span>
              </div>
            </div>
            <div>
              <span className="text-xl font-extrabold text-tertiary mt-8 mb-6 block text-left">
                6.000.000 KZ
              </span>
              <Link 
                to="/inscricao"
                className="flex items-center justify-center gap-2 rounded-full border border-secondary text-secondary hover:bg-secondary/5 transition-all font-bold py-3 text-xs w-full cursor-pointer"
              >
                <span>Solicitar Pacote</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
