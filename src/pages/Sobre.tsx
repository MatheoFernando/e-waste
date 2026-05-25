import { Link } from '@tanstack/react-router'
import { 
  Users2, 
  Leaf, 
  Eye, 
  ChevronRight, 
  RefreshCw, 
  Building2, 
  Award, 
  Scale, 
  Lightbulb, 
  DollarSign, 
  GraduationCap, 
  Droplets, 
  Network, 
  Download, 
  MessageSquare,
  Rocket,
  Briefcase
} from 'lucide-react'
import forumangolaImg from '@/assets/forumangola.jpg'
import economiacircularImg from '@/assets/economiacircular.png'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'

export default function Sobre() {
  const bulletItems = [
    { title: 'Conferências', desc: 'Debates com especialistas' },
    { title: 'Exposição', desc: 'Showcase de tecnologias' },
    { title: 'Networking', desc: 'Conecte-se com líderes' },
    { title: 'Concurso', desc: 'Prémios para inovação' }
  ]

  const objectives = [
    {
      icon: Scale,
      text: 'Desenvolver normas nacionais robustas para a reciclagem certificada de e-waste.'
    },
    {
      icon: Lightbulb,
      text: 'Incentivar o empreendedorismo verde e startups no setor de tecnologia sustentável.'
    },
    {
      icon: DollarSign,
      text: 'Atrair investimento direto estrangeiro para infraestruturas de processamento local.'
    },
    {
      icon: GraduationCap,
      text: 'Capacitar técnicos e profissionais angolanos com certificações internacionais.'
    },
    {
      icon: Droplets,
      text: 'Reduzir drasticamente a contaminação de solos e águas por metais pesados.'
    },
    {
      icon: Network,
      text: 'Consolidar a primeira Rede Nacional de Recolha e Logística Reversa de E-Waste.'
    }
  ]

  return (
    <div className="space-y-0 w-full bg-slate-50 text-slate-800">
      
      {/* ========================================================================= */}
      {/* COMPONENT 1: O QUE É O EVENTO + NOSSA MISSÃO E VISÃO */}
      {/* ========================================================================= */}
      <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-white">
        <div className="max-w-7xl mx-auto space-y-20">
          
          {/* Top Row: Info block & Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Photo with Green overlay badge */}
            <div className="lg:col-span-6 relative flex justify-center h-full">
              <div className="relative max-w-md sm:max-w-lg lg:max-w-none w-full h-[400px] sm:h-[480px]">
                <img 
                  src={forumangolaImg} 
                  alt="E-Waste Forum Angola" 
                  className="rounded-[32px] w-full h-full object-cover shadow-2xl border border-slate-100"
                />
                
                {/* Green badge on the image */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#00B98B] p-6 rounded-2xl shadow-xl text-white text-left border border-white/10">
                  <h4 className="font-display font-extrabold text-2xl sm:text-3xl leading-none mb-1">
                    Angola
                  </h4>
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider leading-relaxed opacity-95">
                    LÍDER REGIONAL NA TRANSIÇÃO PARA UMA ECONOMIA SUSTENTÁVEL.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Information Column */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                SOBRE O FÓRUM
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-tertiary tracking-tight leading-tight">
                O que é o E-Waste Forum Angola?
              </h2>
              <p className="text-sm sm:text-base text-paragraph leading-relaxed font-light">
                O E-Waste Forum Angola é um evento nacional que reúne governo, empresas, startups e investidores para promover soluções sustentáveis e economia circular. Focamos no desafio crescente dos resíduos eletrónicos e como transformá-los em oportunidades económicas.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-100 pt-8">
                {bulletItems.map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#00B98B]/10 rounded-full flex items-center justify-center text-[#00B98B] shrink-0">
                      <Users2 className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-tertiary">{bullet.title}</span>
                      <span className="text-xs text-slate-500">{bullet.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/inscricao"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold px-6 py-3.5 shadow-md transition-all hover:-translate-y-0.5 cursor-pointer text-sm"
                >
                  <span>Inscreva-se para participar</span>
                  <ChevronRight className="h-4.5 w-4.5 text-white" />
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Cards: Missão & Visão */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto pt-6">
            
            <div className="bg-slate-50 rounded-[28px] p-8 border border-slate-200 shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-[#00B98B]/10 border border-[#00B98B]/20 rounded-2xl flex items-center justify-center text-[#00B98B]">
                <Leaf className="h-5 w-5" />
              </div>
              <div className="text-left space-y-2">
                <h3 className="text-lg font-bold text-[#00B98B]">Nossa Missão</h3>
                <p className="text-xs sm:text-sm text-paragraph leading-relaxed font-light">
                  Promover a sustentabilidade e a economia circular no setor tecnológico angolano através da inovação, educação e colaboração multissetorial, garantindo que o progresso digital não comprometa o nosso rico ambiente natural.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-[28px] p-8 border border-slate-200 shadow-sm flex flex-col items-start gap-4 hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 bg-[#00B98B]/10 border border-[#00B98B]/20 rounded-2xl flex items-center justify-center text-[#00B98B]">
                <Eye className="h-5 w-5" />
              </div>
              <div className="text-left space-y-2">
                <h3 className="text-lg font-bold text-[#00B98B]">Visão</h3>
                <p className="text-xs sm:text-sm text-paragraph leading-relaxed font-light">
                  Tomar Angola um hub de referência regional na gestão estratégica de e-waste até 2030, demonstrando que é possível conciliar o crescimento industrial acelerado com a proteção integral dos nossos recursos naturais para as próximas gerações.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* COMPONENT 2: ECONOMIA CIRCULAR EM ANGOLA + OBJETIVOS ESTRATÉGICOS */}
      {/* ========================================================================= */}
      <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* Rounded Dark Card Container */}
          <div className="bg-[#002d4a] rounded-[32px] p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              
              {/* Left text column */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                  O NOVO PARADIGMA
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
                  Economia Circular em Angola
                </h2>
                
                <p className="text-sm text-slate-350 leading-relaxed font-light">
                  Em Angola, a economia circular representa a transição do modelo tradicional de extração e descarte para um sistema regenerativo. Ao invés de vermos o lixo eletrónico como um passivo ambiental, passamos a vê-lo como uma &ldquo;mina urbana&rdquo; de recursos preciosos.
                </p>
                <p className="text-sm text-slate-350 leading-relaxed font-light">
                  Esta abordagem permite que materiais valiosos retornem ao ciclo produtivo, reduzindo a necessidade de novas extrações e criando uma cadeia de valor local que fortalece a nossa autonomia tecnológica.
                </p>

                <div className="flex flex-wrap gap-3.5 pt-4">
                  <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-xs font-semibold px-4 py-2 rounded-full text-slate-200">
                    <RefreshCw className="h-3.5 w-3.5 text-[#00B98B] animate-spin-slow" />
                    Ciclo Regenerativo
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-xs font-semibold px-4 py-2 rounded-full text-slate-200">
                    <Building2 className="h-3.5 w-3.5 text-[#00B98B]" />
                    Valorização de Resíduos
                  </span>
                </div>
              </div>

              {/* Right column: image & subcard details */}
              <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-[28px] p-6 space-y-6 flex flex-col">
                <img 
                  src={economiacircularImg} 
                  alt="Pilares Economia Circular" 
                  className="rounded-2xl w-full h-[220px] object-cover border border-white/10"
                />
                
                <div className="text-left space-y-3">
                  <h4 className="text-base font-bold text-[#00B98B] flex items-center gap-1.5">
                    <Award className="h-4.5 w-4.5" />
                    Pilares para Angola
                  </h4>
                  <ul className="space-y-2.5 text-xs text-slate-300 font-light leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00B98B] shrink-0 mt-1.5" />
                      <span>Preservação da biodiversidade endémica angolana.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00B98B] shrink-0 mt-1.5" />
                      <span>Redução da dependência de importações de matéria-prima.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00B98B] shrink-0 mt-1.5" />
                      <span>Fortalecimento da indústria de reparação e refabrico.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* Strategic Objectives Grid */}
          <div className="space-y-12">
            
            {/* Header row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-slate-200 pb-8">
              <div className="lg:col-span-7 space-y-2 text-left">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                  OBJETIVOS
                </span>
                <h3 className="font-display font-extrabold text-3xl text-tertiary tracking-tight leading-none">
                  Objetivos Estratégicos
                </h3>
              </div>
              <div className="lg:col-span-5 text-left">
                <p className="text-sm text-paragraph font-light leading-relaxed">
                  Estabelecemos metas concretas para impulsionar a mudança estrutural necessária na gestão de resíduos eletrónicos em Angola.
                </p>
              </div>
            </div>

            {/* Grid list 3x2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {objectives.map((obj, idx) => {
                const Icon = obj.icon
                return (
                  <div 
                    key={idx}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md hover:border-slate-300 transition-all duration-300 text-left"
                  >
                    <div className="w-10 h-10 bg-[#00B98B]/10 rounded-xl flex items-center justify-center text-[#00B98B] shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs sm:text-sm text-tertiary leading-relaxed font-semibold">
                      {obj.text}
                    </p>
                  </div>
                )
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* COMPONENT 3: EXPECTATIVAS + CONCLUDING CTA BANNER */}      <section className="py-20 w-full px-6 md:px-12 lg:px-[115px] bg-[#002d4a] relative overflow-hidden text-white border-b border-slate-900">
        <img 
          src={leftCard} 
          alt="Circuit Left" 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.04] pointer-events-none mix-blend-screen" 
        />
        <img 
          src={rightCard} 
          alt="Circuit Right" 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.04] pointer-events-none mix-blend-screen" 
        />
        
        <div className="max-w-7xl mx-auto space-y-12 relative z-10 text-center">
          
          {/* Expectations Block */}
          <div className="space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
              EXPECTATIVA DO FÓRUM
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Expectativas 2026
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            
            <div className="border border-white/10 bg-white/5 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-[#00B98B] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
                <Users2 className="h-6 w-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  10 +
                </span>
                <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                  Participantes
                </span>
              </div>
            </div>

            <div className="border border-white/10 bg-white/5 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-[#00B98B] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
                <Rocket className="h-6 w-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  1 +
                </span>
                <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                  Participantes
                </span>
              </div>
            </div>

            <div className="border border-white/10 bg-white/5 rounded-3xl p-6 flex items-center gap-5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <div className="w-14 h-14 bg-[#00B98B] rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-emerald-500/10">
                <Briefcase className="h-6 w-6" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-2xl sm:text-3xl font-extrabold text-white">
                  2 +
                </span>
                <span className="text-xs text-slate-350 font-medium uppercase tracking-wider">
                  Participantes
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* COMPONENT 4: FULL-BLEED CTA BANNER */}
      {/* ========================================================================= */}
      <section 
        style={{ background: 'linear-gradient(106.74deg, #003156 13.87%, #00B98B 98.68%)' }}
        className="py-24 w-full px-6 md:px-12 lg:px-[115px] relative overflow-hidden text-white text-center"
      >
        <img 
          src={leftCard} 
          alt="Circuit Left" 
          className="absolute left-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.08] pointer-events-none mix-blend-screen" 
        />
        <img 
          src={rightCard} 
          alt="Circuit Right" 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-48 sm:w-64 md:w-80 h-auto opacity-[0.08] pointer-events-none mix-blend-screen" 
        />

        <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Pronto para dar o próximo passo pela sustentabilidade?
          </h3>
          
          <p className="max-w-2xl text-xs sm:text-sm md:text-base text-slate-200/80 leading-relaxed font-light mx-auto">
            Faça o download do nosso media kit detalhado ou agende uma reunião estratégica com nossa equipe comercial.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold px-8 py-4 shadow-lg shadow-secondary/20 transition-all hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
            >
              <Download className="h-4.5 w-4.5" />
              <span>Baixar brochura</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 hover:border-white/40 text-white font-semibold px-8 py-4 transition-all backdrop-blur hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
            >
              <MessageSquare className="h-4.5 w-4.5 text-white" />
              <span>Fala Connosco</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}

