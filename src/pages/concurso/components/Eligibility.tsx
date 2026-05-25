import { ShieldAlert, CheckCircle2 } from 'lucide-react'

export default function Eligibility() {
  return (
    <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Red Card: Não Elegível */}
        <div className="bg-red-50/20 rounded-[28px] p-8 border border-red-200/50 shadow-sm flex flex-col items-start gap-5 hover:shadow-md transition-all duration-300">
          <div className="w-12 h-12 bg-red-100/50 border border-red-200/60 rounded-2xl flex items-center justify-center text-red-600">
            <ShieldAlert className="h-6 w-6" />
          </div>
          
          <div className="text-left space-y-4 w-full">
            <h3 className="text-lg font-bold text-red-700">Não Elegível</h3>
            
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold mt-0.5">✗</span>
                <span>Projetos já totalmente financiados e em fase comercial avançada.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold mt-0.5">✗</span>
                <span>Ideias copiadas ou sem comprovação de autoria.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-red-500 font-bold mt-0.5">✗</span>
                <span>Participantes fora do âmbito definido.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Green Card: Conformidade Legal & Ética */}
        <div className="bg-emerald-50/20 rounded-[28px] p-8 border border-emerald-200/50 shadow-sm flex flex-col items-start gap-5 hover:shadow-md transition-all duration-300">
          <div className="w-12 h-12 bg-emerald-100/50 border border-emerald-200/60 rounded-2xl flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          
          <div className="text-left space-y-4 w-full">
            <h3 className="text-lg font-bold text-emerald-700">Conformidade Legal & Ética</h3>
            
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-700 font-light leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>As ideias não devem violar direitos de propriedade intelectual.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>Projetos devem respeitar normas ambientais e legais vigentes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                <span>Participantes devem garantir a veracidade das informações submetidas.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </section>
  )
}
