import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import profCorporateImg from '@/assets/professorcorporate.jpg'

export default function FocalThemes() {
  const checklists = [
    {
      title: 'Gestão de Resíduos Eletrónicos',
      desc: 'Soluções de recolha, triagem e valorização de materiais valiosos em dispositivos obsoletos.'
    },
    {
      title: 'Economia Circular no Retalho',
      desc: 'Modelos de negócio "Product-as-a-Service" e sistemas de logística reversa para Angola.'
    },
    {
      title: 'Maturidade: da Ideação ao MVP',
      desc: 'Aceitamos desde ideias estruturadas (fase de conceito) até protótipos funcionais que necessitem de escala.'
    }
  ]

  return (
    <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Checklist details & button */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
              O QUE PROCURAMOS?
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight leading-tight">
              Foco Temático & Níveis de Maturidade
            </h2>
          </div>

          <div className="flex flex-col gap-5 w-full">
            {checklists.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <span className="w-5 h-5 rounded-full bg-[#00B98B]/10 border border-[#00B98B]/25 flex items-center justify-center text-[#00B98B] shrink-0 text-[10px] font-extrabold mt-1">
                  ✓
                </span>
                <div className="space-y-1">
                  <h4 className="text-sm sm:text-base font-bold text-tertiary">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-paragraph leading-relaxed font-light">{item.desc}</p>
                </div>
              </div>
            ))}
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

        {/* Right Column: professorcorporate.jpg image with overlay badge */}
        <div className="lg:col-span-5 relative flex justify-center h-full">
          <div className="relative max-w-md sm:max-w-lg lg:max-w-none w-full h-[400px] sm:h-[480px]">
            <img 
              src={profCorporateImg} 
              alt="Maturity plant chip" 
              className="rounded-[36px] w-full h-full object-cover shadow-2xl border border-slate-100"
            />
            
            {/* Green stats overlay badge */}
            <div className="absolute bottom-6 left-6 bg-[#00B98B] py-5 px-6 rounded-2xl shadow-xl text-white text-left border border-white/10 shrink-0">
              <h4 className="font-display font-extrabold text-3xl sm:text-4xl leading-none">
                04
              </h4>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-90 leading-none mt-1">
                ÁREAS DE FOCO
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
