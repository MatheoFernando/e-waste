import React from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import pauloGeorge2Img from '@/assets/paulo george2.png'
import pauloGeorge3Img from '@/assets/paulo george 3.jpg'
import pauloGeorge4Img from '@/assets/paulo george 4.jpg'
import oroconImg from '@/assets/orocon.png'
import leftCard from '@/assets/leftcard.png'
import rightCard from '@/assets/rightcard.png'

const SPEAKERS = [
  { img: pauloGeorge2Img, name: 'Paulo Jorge', role: 'CEO, E-Waste Forum Angola' },
  { img: pauloGeorge3Img, name: 'Paulo Jorge', role: 'Diretor de Sustentabilidade' },
  { img: pauloGeorge4Img, name: 'Paulo Jorge', role: 'Especialista em Economia Circular' },
  { img: pauloGeorge2Img, name: 'Paulo Jorge', role: 'CEO, E-Waste Forum Angola' },
  { img: pauloGeorge3Img, name: 'Paulo Jorge', role: 'Investigador Senior' },
  { img: pauloGeorge4Img, name: 'Paulo Jorge', role: 'Gestor de Inovação Verde' },
]

export default function Oradores() {
  return (
    <div className="w-full min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">

      <div className="w-full px-4 sm:px-12 lg:px-[115px] pb-0 flex-1">
        <div className="max-w-7xl mx-auto bg-[#f8f9fa] rounded-[32px] p-6 sm:p-10 shadow-2xl border border-slate-200/80 space-y-12">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-left border-b border-slate-200 pb-8">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00B98B] block">
                CONHECIMENTO E INOVAÇÃO
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#002d4a] tracking-tight">
                Oradores & <span className="text-[#00B98B]">Especialistas</span>
              </h2>
              <p className="text-sm text-slate-500 font-light max-w-2xl leading-relaxed">
                Reunimos as mentes mais brilhantes da economia circular, tecnologia e sustentabilidade para moldar o futuro do lixo eletrónico em Angola e no mundo.
              </p>
            </div>

            <Link
              to="/inscricao"
              className="bg-[#00B98B] hover:bg-[#00B98B]/95 text-white font-bold rounded-full px-6 py-3.5 text-sm shadow-md inline-flex items-center gap-1.5 cursor-pointer transition-all self-start md:self-auto shrink-0 hover:-translate-y-0.5"
            >
              <span>Ser um orador</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPEAKERS.map((sp, idx) => (
              <div
                key={idx}
                className="bg-[#002133] border border-slate-800 rounded-3xl overflow-hidden relative hover:border-[#00B98B]/40 transition-all group shadow-lg"
              >
                <div className="h-56 sm:h-64 w-full overflow-hidden">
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

        </div>
      </div>

      <section
        style={{ background: 'linear-gradient(106.74deg, #003156 13.87%, #00B98B 98.68%)' }}
        className="py-20 w-full px-6 md:px-12 lg:px-[115px] relative overflow-hidden text-white text-center mt-20"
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
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
            Não perca a oportunidade de aprender com estes visionários.
          </h3>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              to="/inscricao"
              className="inline-flex items-center gap-2 rounded-full bg-[#00B98B] hover:bg-[#00B98B]/90 text-white font-bold px-8 py-4 shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
            >
              <span>Inscrever-se para participar</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/programa"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 hover:border-white/40 text-white font-semibold px-8 py-4 transition-all backdrop-blur hover:-translate-y-0.5 cursor-pointer text-sm w-full sm:w-auto justify-center"
            >
              <span>Ver agenda</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
