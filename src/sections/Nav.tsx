import React from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { useAppStore } from '@/store/useAppStore'
import { Menu, X, ChevronRight, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import logoImg from '@/assets/logo.jpg'

export default function Nav() {
  const { menuOpen, setMenuOpen } = useAppStore()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Expositores', path: '/expositor' },
    { name: 'Visitantes', path: '/participantes' },
    { name: 'Concurso', path: '/concurso' },
    { name: 'Programa', path: '/programa' },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <header className={`sticky top-0 z-50 w-full bg-white backdrop-blur-md transition-all duration-300 ${
      isScrolled ? 'border-b-[4px] border-secondary shadow-md' : 'border-b border-slate-100 shadow-sm'
    }`}>
      <div className="w-full px-6 md:px-12 lg:px-[115px]">
        <div className="flex h-20 items-center justify-between">
          
          <Link to="/" className="flex items-center group shrink-0" onClick={() => setMenuOpen(false)}>
            <img 
              src={logoImg} 
              alt="E-Waste Forum Angola 2026 Logo" 
              className="h-14 w-auto rounded-xl object-contain group-hover:scale-102 transition-transform duration-300"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            <nav className="flex items-center gap-7 lg:gap-9">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-[15px] font-display font-bold transition-colors ${
                    isActive(link.path)
                      ? 'text-secondary'
                      : 'text-tertiary hover:text-secondary'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <Link
              to="/inscricao"
              className="bg-secondary text-white hover:bg-secondary/95 active:scale-98 transition-all font-display font-bold rounded-full px-6 py-3.5 text-[14px] shadow-md shadow-secondary/10 flex items-center gap-2 group/btn cursor-pointer"
            >
              <span>Inscreva-se para participar</span>
              <ChevronRight className="h-4.5 w-4.5 text-white group-hover/btn:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="h-5 w-5 text-tertiary" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-b border-slate-200 bg-white lg:hidden overflow-hidden"
          >
            <div className="space-y-4 px-6 pt-2 pb-8">
              <div className="flex flex-col gap-3.5 pb-4 border-b border-slate-100">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`text-sm font-bold transition-all py-1.5 ${
                      isActive(link.path)
                        ? 'text-secondary pl-2 border-l-2 border-secondary'
                        : 'text-slate-600 hover:text-secondary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/inscricao"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-secondary py-3 text-center text-sm font-bold text-white hover:bg-secondary/95 transition-colors shadow-md"
                >
                  <FileText className="h-4.5 w-4.5 text-white" />
                  Inscreva-se para participar
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
