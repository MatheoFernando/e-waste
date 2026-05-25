import React from 'react'
import { ChevronRight, Building, Briefcase, Rocket, GraduationCap, TrendingUp, Users2, Eye, BarChart3 } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import feiraComercialImg from '@/assets/feiracomercial.jpg'
import sobreForumImg from '@/assets/sobreforum.jpg'

const AUDIENCE_CARDS = [
  {
    title: 'Governo',
    desc: 'Decisores políticos e reguladores focados em sustentabilidade urbana e gestão de resíduos em Angola.',
    icon: Building,
    dark: false,
    green: false,
  },
  {
    title: 'Empresas',
    desc: 'Grandes organizações e PMEs que buscam alinhar suas operações com metas ESG e conformidade ambiental.',
    icon: Briefcase,
    dark: true,
    green: false,
  },
  {
    title: 'Startups',
    desc: 'Inovadores tecnológicos apresentando soluções disruptivas para a economia circular.',
    icon: Rocket,
    dark: true,
    green: false,
  },
  {
    title: 'Universidades',
    desc: 'Académicos e estudantes pesquisando novos métodos de recuperação de materiais valiosos.',
    icon: GraduationCap,
    dark: false,
    green: false,
  },
  {
    title: 'Investidores',
    desc: 'Capital de risco e anjos focados em infraestrutura verde e tecnologias limpas em África.',
    icon: TrendingUp,
    dark: false,
    green: true,
  },
]

const BENEFIT_CARDS = [
  {
    title: 'Networking Elite',
    desc: 'Conecte-se com CEOs, Ministros e tomadores de decisão do setor.',
    icon: Users2,
  },
  {
    title: 'Visibilidade Global',
    desc: 'Sua marca exposta em mídia nacional e internacional especializada.',
    icon: Eye,
  },
  {
    title: 'Novos Negócios',
    desc: 'Ambiente propício para assinaturas de MOUs e parcerias comerciais.',
    icon: Briefcase,
  },
  {
    title: 'Market Intel',
    desc: 'Acesso privilegiado a dados sobre o mercado de resíduos em Angola.',
    icon: BarChart3,
  },
]

export default function Participantes() {
  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      <div className="w-full px-4 sm:px-12 lg:px-[115px] pb-20 flex-1">
        <div className="max-w-7xl mx-auto bg-white rounded-[32px] p-6 sm:p-10 shadow-2xl border border-slate-200/80 space-y-20">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="inline-block bg-[#00B98B]/10 border border-[#00B98B]/25 text-[#00B98B] text-xs font-extrabold uppercase px-4 py-1.5 rounded-full tracking-wider">
                VISITANTES 2026
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#002d4a] tracking-tight leading-tight">
                Junte-se à <span className="text-[#00B98B]">Transformação</span>
              </h2>
              <p className="text-sm md:text-base text-slate-500 font-light leading-relaxed">
                Conecte sua marca aos líderes mundiais em sustentabilidade e tecnologia. Seja um catalisador para a economia circular no maior fórum de e-waste da África Austral.
              </p>

              <div className="pt-2">
                <Link
                  to="/inscricao"
                  className="bg-[#00B98B] hover:bg-[#00B98B]/95 text-white font-bold rounded-full px-8 py-4 text-sm shadow-md inline-flex items-center gap-1.5 cursor-pointer transition-all hover:-translate-y-0.5"
                >
                  <span>Garantir minha vaga</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] overflow-hidden border border-slate-200 shadow-xl h-[260px] sm:h-[340px] relative">
                <img
                  src={feiraComercialImg}
                  alt="Networking"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#002133] rounded-[28px] p-8 sm:p-12 text-white border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 text-left">
              <div className="lg:col-span-5">
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight">
                  Quem deve participar?
                </h3>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm text-slate-300 font-light leading-relaxed">
                  O fórum é o ponto de encontro para visionários que acreditam que o lixo de hoje é o recurso de amanhã. Procuramos líderes, pensadores e executores prontos para implementar a economia circular em solo angolano.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10 text-left">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                PÚBLICO-ALVO
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#002d4a] tracking-tight">
                Ecossistema de Inovação
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AUDIENCE_CARDS.map((card, idx) => {
                const Icon = card.icon
                return (
                  <div
                    key={idx}
                    className={`rounded-3xl p-6 sm:p-8 border flex flex-col justify-between min-h-[200px] transition-all hover:shadow-lg ${
                      card.green
                        ? 'bg-[#00B98B] border-[#00B98B] text-white'
                        : card.dark
                          ? 'bg-[#002133] border-slate-800 text-white'
                          : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 mb-6 ${
                      card.green
                        ? 'bg-white/15 text-white'
                        : card.dark
                          ? 'bg-white/10 text-[#00B98B]'
                          : 'bg-[#00B98B]/10 text-[#00B98B]'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="space-y-2 text-left">
                      <h3 className="text-lg font-bold tracking-tight">{card.title}</h3>
                      <p className={`text-sm leading-relaxed ${
                        card.green
                          ? 'text-white/85 font-light'
                          : card.dark
                            ? 'text-slate-300 font-light'
                            : 'text-slate-500 font-light'
                      }`}>
                        {card.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div
            className="rounded-[32px] p-8 sm:p-16 text-white text-center relative overflow-hidden shadow-2xl border border-slate-800"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 33, 51, 0.82), rgba(0, 33, 51, 0.82)), url(${sobreForumImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                Não fique de fora da transformação sustentável
              </h3>
              <p className="text-sm sm:text-base text-slate-200/90 font-light leading-relaxed max-w-2xl mx-auto">
                Junte-se aos principais players do mercado e lidere o futuro da economia circular em Angola. Inscrições abertas para o lote final.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Link
                  to="/inscricao"
                  className="bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold rounded-full px-8 py-4 text-sm shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto justify-center inline-flex items-center gap-1.5"
                >
                  <span>Garantir vaga agora</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/patrocinador"
                  className="border border-white/20 bg-white/10 hover:bg-white/25 text-white font-semibold rounded-full px-8 py-4 text-sm transition-all hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto justify-center inline-flex items-center gap-1.5"
                >
                  <span>Ser expositor</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-10 text-left">
            <div className="space-y-2 text-center">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                PORQUE PARTICIPAR
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#002d4a] tracking-tight">
                Benefícios de Participar
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {BENEFIT_CARDS.map((benefit, idx) => {
                const Icon = benefit.icon
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-left flex flex-col gap-4"
                  >
                    <div className="h-10 w-10 bg-[#00B98B]/10 border border-[#00B98B]/20 text-[#00B98B] rounded-2xl flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="space-y-2 text-left">
                      <h3 className="text-sm sm:text-base font-bold text-[#002d4a] tracking-tight">{benefit.title}</h3>
                      <p className="text-sm text-slate-500 font-light leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
