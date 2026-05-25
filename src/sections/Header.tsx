import React from 'react'
import { Link } from '@tanstack/react-router'
import { MapPin, ChevronRight, ChevronUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import videoBg from '@/assets/discussion-conference-and-speaker-with-business-p-2025-12-17-15-05-36-utc.mp4'

interface HeaderProps {
  variant: 'home' | 'page'
  title?: string
  subtitle?: string
  category?: string
  bgGradient?: string
}

export default function Header({
  variant,
  title = 'E-Waste Forum Angola 2026',
  subtitle = 'Promovendo a economia circular e a gestão inteligente de resíduos eletrónicos em Angola.',
  category,
}: HeaderProps) {
  if (variant === 'home') {
    const [timeLeft, setTimeLeft] = React.useState({
      days: 120,
      hours: 14,
      minutes: 35,
      seconds: 20,
    })

    React.useEffect(() => {
      const targetDate = new Date('2026-06-15T09:00:00')
      const updateCountdown = () => {
        const now = new Date()
        const diff = targetDate.getTime() - now.getTime()

        if (diff <= 0) {
          setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
          return
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((diff / (1000 * 60)) % 60)
        const seconds = Math.floor((diff / 1000) % 60)

        setTimeLeft({ days, hours, minutes, seconds })
      }

      updateCountdown()
      const timer = setInterval(updateCountdown, 1000)
      return () => clearInterval(timer)
    }, [])

    const [showScrollBtn, setShowScrollBtn] = React.useState(false)
    const [arrowDir, setArrowDir] = React.useState<'down' | 'up'>('down')

    React.useEffect(() => {
      const handleScroll = () => {
        const scrollY = window.scrollY
        if (scrollY > 200) {
          setShowScrollBtn(true)
        } else {
          setShowScrollBtn(false)
        }

        if (scrollY > 600) {
          setArrowDir('up')
        } else {
          setArrowDir('down')
        }
      }

      window.addEventListener('scroll', handleScroll)
      return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleScrollClick = () => {
      if (arrowDir === 'down') {
        window.scrollTo({
          top: window.innerHeight * 0.9,
          behavior: 'smooth',
        })
        setArrowDir('up')
      } else {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
        setArrowDir('down')
      }
    }

    return (
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center text-center px-4 py-24 text-white overflow-hidden bg-slate-955">
        
        <video
          src={videoBg}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(2,6,23,0.85)_100%)]" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/45 px-4 py-2 text-xs font-bold text-primary backdrop-blur-md mb-8 animate-fade-in shadow-lg">
            <MapPin className="h-3.5 w-3.5 text-primary animate-pulse" />
            <span className="tracking-wide uppercase">Luanda, Angola &bull; 15-17 Junho 2026</span>
          </div>

          <div className="space-y-4 max-w-4xl">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
              E-Waste Forum Angola 2026
            </h1>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight text-primary mt-2">
              Reciclagem e Economia Circular
            </h2>
            <p className="max-w-2xl text-sm sm:text-base md:text-lg text-slate-250 leading-relaxed font-light mt-6 mx-auto">
              O maior encontro estratégico entre Governo, empresas e inovação para transformar o futuro sustentável do país. Lidere a mudança tecnológica em Angola.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center items-center w-full max-w-md mx-auto">
            <Link
              to="/inscricao"
              className="inline-flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-4 shadow-lg shadow-secondary/20 hover:shadow-secondary/35 transition-all hover:-translate-y-0.5 cursor-pointer text-sm tracking-wide w-full sm:w-auto justify-center"
            >
              <span>Inscreva-se para participar</span>
              <ChevronRight className="h-4.5 w-4.5 text-white" />
            </Link>
            <Link
              to="/expositor"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/25 hover:border-white/40 text-white font-semibold px-8 py-4 transition-all backdrop-blur hover:-translate-y-0.5 cursor-pointer text-sm tracking-wide w-full sm:w-auto justify-center"
            >
              <span>Ser expositor</span>
              <ChevronRight className="h-4.5 w-4.5 text-white" />
            </Link>
          </div>

          <div className="mt-16 w-full max-w-3xl rounded-3xl border border-white/10 bg-black/35 px-4 py-6 sm:p-6 backdrop-blur-md shadow-2xl flex items-center justify-around text-center">
            
            <div className="flex-1">
              <span className="block font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs font-bold text-slate-400 tracking-widest mt-1.5 uppercase">
                Dias
              </span>
            </div>

            <div className="h-10 w-[1px] bg-white/15 hidden sm:block" />

            <div className="flex-1">
              <span className="block font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs font-bold text-slate-400 tracking-widest mt-1.5 uppercase">
                Horas
              </span>
            </div>

            <div className="h-10 w-[1px] bg-white/15 hidden sm:block" />

            <div className="flex-1">
              <span className="block font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs font-bold text-slate-400 tracking-widest mt-1.5 uppercase">
                Minutos
              </span>
            </div>

            <div className="h-10 w-[1px] bg-white/15 hidden sm:block" />

            <div className="flex-1">
              <span className="block font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight text-primary animate-pulse">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="block text-[10px] sm:text-xs font-bold text-slate-400 tracking-widest mt-1.5 uppercase">
                Segundos
              </span>
            </div>

          </div>

        </div>

        <AnimatePresence>
          {showScrollBtn && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleScrollClick}
              className="fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-white text-secondary shadow-2xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="Scroll Toggle"
            >
              <motion.div
                animate={{ rotate: arrowDir === 'down' ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <ChevronUp className="h-6 w-6 text-secondary" strokeWidth={3} />
              </motion.div>
            </motion.button>
          )}
        </AnimatePresence>

      </section>
    )
  }

  return (
    <section 
      style={{ background: 'linear-gradient(106.74deg, #003156 13.87%, #00B98B 98.68%)' }}
      className="relative overflow-hidden pt-28 pb-36 sm:pt-32 sm:pb-40 text-white w-full"
    >
      <div className="absolute top-0 right-0 -z-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

      <div className="absolute inset-0 -z-10 opacity-[0.03] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-[115px] relative z-10">
        <div className="flex flex-col space-y-2.5 text-left">
          {category && (
            <span className="text-[13px] font-extrabold uppercase tracking-[0.15em] text-primary">
              {category}
            </span>
          )}

          <div className="max-w-3xl space-y-3">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm sm:text-base text-slate-200/85 max-w-2xl font-light leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-10 bg-slate-50 rounded-t-[32px] sm:rounded-t-[44px] z-10" />
    </section>
  )
}

