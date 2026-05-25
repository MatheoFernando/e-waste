import React, { useRef, useState } from 'react'
import { Users as UsersIcon, MapPin, ChevronRight, ChevronLeft } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import pauloGeorge2Img from '@/assets/paulo george2.png'
import pauloGeorge3Img from '@/assets/paulo george 3.jpg'
import pauloGeorge4Img from '@/assets/paulo george 4.jpg'
import oroconImg from '@/assets/orocon.png'

const DIA1_EVENTS = [
  { time: '08:00', title: 'Acreditação e Welcome Coffee', room: 'Auditório Principal' },
  { time: '09:00', title: 'Sessão de Abertura Oficial', room: 'Auditório Principal' },
  { time: '10:30', title: 'Keynote Internacional: Futuro Circular', room: 'Auditório Principal' },
  { time: '12:00', title: 'Painel: Economia Circular em Angola', room: 'Auditório Principal' },
  { time: '14:30', title: 'Painel: Oportunidades de Investimento', room: 'Auditório Principal' },
]

const DIA2_EVENTS = [
  { time: '08:30', title: 'Abertura da Exposição de Tecnologia', room: 'Área de Exposição' },
  { time: '10:00', title: 'Networking entre Empresas e Investidores', room: 'Área de Exposição' },
  { time: '11:30', title: 'Apresentação de Startups (Elevator Pitch)', room: 'Área de Exposição' },
  { time: '14:00', title: 'Demonstrações Tecnológicas ao Vivo', room: 'Área de Exposição' },
  { time: '17:00', title: 'Encerramento e Coquetel de Networking', room: 'Área de Exposição' },
]

const SPEAKERS = [
  { img: pauloGeorge2Img, name: 'Paulo Jorge', role: 'CEO, E-Waste Forum Angola' },
  { img: pauloGeorge3Img, name: 'Paulo Jorge', role: 'Diretor de Sustentabilidade' },
  { img: pauloGeorge4Img, name: 'Paulo Jorge', role: 'Especialista em Economia Circular' },
]

export default function Programa() {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const scrollTo = (idx: number) => {
    const container = carouselRef.current
    if (!container) return
    const card = container.children[idx] as HTMLElement
    if (card) {
      container.scrollTo({ left: card.offsetLeft - container.offsetLeft, behavior: 'smooth' })
    }
    setCurrentSlide(idx)
  }

  const prev = () => scrollTo(Math.max(0, currentSlide - 1))
  const next = () => scrollTo(Math.min(SPEAKERS.length - 1, currentSlide + 1))

  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">

      <div className="w-full px-4 sm:px-12 lg:px-[115px] pb-20 flex-1">
        <div className="max-w-7xl mx-auto bg-[#f8f9fa] rounded-[32px] p-6 sm:p-10 shadow-2xl border border-slate-200/80 space-y-16">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-start">

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-left">
                <div className="h-14 w-14 rounded-2xl bg-[#00B98B] flex items-center justify-center text-white shadow-lg shadow-[#00B98B]/10 shrink-0">
                  <UsersIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Conferência Técnica</p>
                  <h2 className="text-xl font-extrabold text-[#002d4a]">Dia 1</h2>
                </div>
              </div>

              <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-8 space-y-6 text-left">
                {DIA1_EVENTS.map((event, idx) => (
                  <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                    <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 bg-[#f8f9fa] pr-2">
                      <span className="text-xs font-bold text-slate-400 font-mono tracking-tight bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
                        {event.time}
                      </span>
                    </div>

                    <div className="w-full bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#002d4a] leading-snug">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#00B98B] font-bold uppercase tracking-wider">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{event.room}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-left">
                <div className="h-14 w-14 rounded-2xl bg-[#00B98B] flex items-center justify-center text-white shadow-lg shadow-[#00B98B]/10 shrink-0">
                  <UsersIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Conferência Técnica</p>
                  <h2 className="text-xl font-extrabold text-[#002d4a]">Dia 2</h2>
                </div>
              </div>

              <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-8 space-y-6 text-left">
                {DIA2_EVENTS.map((event, idx) => (
                  <div key={idx} className="relative flex items-start gap-4 sm:gap-6 group">
                    <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 bg-[#f8f9fa] pr-2">
                      <span className="text-xs font-bold text-slate-400 font-mono tracking-tight bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
                        {event.time}
                      </span>
                    </div>

                    <div className="w-full bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#002d4a] leading-snug">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-[#00B98B] font-bold uppercase tracking-wider">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{event.room}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <section className="bg-[#002133] border border-slate-800 rounded-[32px] p-6 sm:p-10 md:p-12 relative overflow-hidden text-white w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left relative z-10">
              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                  Oradores confirmados
                </h2>
                <p className="text-sm text-slate-300 font-light max-w-xl leading-relaxed">
                  Conheça e aprenda com mentes líderes do setor e aproveite a expertise de líderes de pensamento e especialistas.
                </p>
              </div>

              <Link
                to="/oradores"
                className="bg-[#00B98B] hover:bg-[#00B98B]/95 text-white font-bold rounded-full px-6 py-3.5 text-sm shadow-md inline-flex items-center gap-1.5 cursor-pointer transition-all self-start md:self-auto shrink-0 hover:-translate-y-0.5"
              >
                <span>Ver todos</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="relative z-10">
              <div
                ref={carouselRef}
                className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none' }}
              >
                {SPEAKERS.map((sp, idx) => (
                  <div
                    key={idx}
                    className="flex-none w-[85vw] sm:w-[360px] md:w-[420px] bg-[#0d2438]/70 border border-slate-700/60 rounded-3xl overflow-hidden relative snap-start hover:border-[#00B98B]/40 transition-all group"
                  >
                    <div className="h-64 sm:h-72 w-full overflow-hidden">
                      <img
                        src={sp.img}
                        alt={sp.name}
                        className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-5 text-left space-y-1">
                      <h3 className="text-base font-bold text-[#00B98B]">{sp.name}</h3>
                      <span className="text-xs text-slate-400 font-medium block">{sp.role}</span>
                      <p className="text-xs text-slate-300 leading-relaxed pt-1">
                        Especialista reconhecido internacionalmente em gestão de resíduos eletrónicos e economia circular sustentável em África.
                      </p>
                    </div>

                    <div className="absolute top-4 right-4 h-9 w-9 bg-white rounded-full flex items-center justify-center p-1.5 shadow-md">
                      <img src={oroconImg} alt="Orocon" className="h-full w-full object-contain" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6">
                <div className="flex gap-2">
                  {SPEAKERS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => scrollTo(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        currentSlide === idx ? 'w-6 bg-[#00B98B]' : 'w-2 bg-slate-600 hover:bg-slate-500'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={prev}
                    disabled={currentSlide === 0}
                    className="h-10 w-10 rounded-full border border-slate-700 bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={next}
                    disabled={currentSlide === SPEAKERS.length - 1}
                    className="h-10 w-10 rounded-full border border-slate-700 bg-[#00B98B] hover:bg-[#00B98B]/80 flex items-center justify-center text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-center relative z-10">
              <Link
                to="/oradores"
                className="bg-[#00B98B] hover:bg-[#00B98B]/95 text-white font-bold rounded-full px-8 py-4 text-sm shadow-md inline-flex items-center gap-1.5 transition-colors cursor-pointer hover:-translate-y-0.5"
              >
                <span>Ser um orador</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

        </div>
      </div>

    </div>
  )
}
