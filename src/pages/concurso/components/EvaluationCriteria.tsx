
export default function EvaluationCriteria() {
  const criteria = [
    {
      pct: '25%',
      title: 'Viabilidade Técnica',
      desc: 'O projeto é tecnicamente possível de implementar com a tecnologia disponível?'
    },
    {
      pct: '25%',
      title: 'Escalabilidade',
      desc: 'A solução pode ser aplicada em diferentes províncias ou a nível nacional?'
    },
    {
      pct: '25%',
      title: 'Sustentabilidade',
      desc: 'O modelo de negócio gera receita para se manter sem depender apenas de subsídios?'
    },
    {
      pct: '25%',
      title: 'Redução de Pegada',
      desc: 'Qual o impacto direto na redução do lixo eletrónico despejado no ambiente?'
    }
  ]

  return (
    <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-white">
      <div className="max-w-7xl mx-auto bg-[#002D4A] border border-slate-800 rounded-[32px] p-8 md:p-14 text-white shadow-xl relative overflow-hidden">
        
        {/* Header centered */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
            TRANSPARÊNCIA TOTAL
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
            Critérios de Avaliação
          </h2>
        </div>

        {/* Four columns side-by-side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {criteria.map((item, idx) => (
            <div 
              key={idx}
              className="border border-white/10 bg-white/5 rounded-3xl p-6 flex flex-col justify-between items-start text-left hover:bg-white/10 hover:border-white/15 transition-all duration-300 h-full"
            >
              <div className="space-y-4">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#00B98B] block">
                  {item.pct}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
