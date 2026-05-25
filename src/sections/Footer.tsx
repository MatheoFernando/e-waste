
import { Link } from '@tanstack/react-router'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Linkedin, Facebook, Instagram } from '../components/BrandIcons'
import logoImg from '@/assets/logo.jpg'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="w-full px-6 md:px-[113px] pt-[108px] pb-[60px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          
          <div className="space-y-6 md:col-span-5">
            <Link to="/" className="flex items-center group">
              <img 
                src={logoImg} 
                alt="E-Waste Forum Angola 2026 Logo" 
                className="h-16 w-auto rounded-xl object-contain group-hover:scale-102 transition-transform duration-300"
              />
            </Link>

            <p className="text-[14px] text-paragraph leading-relaxed max-w-sm">
              Transformando o futuro tecnológico de Angola através da economia circular e sustentabilidade ativa.
            </p>

            <div className="flex gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-tertiary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-tertiary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-tertiary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          <div className="space-y-6 md:col-span-3 md:pl-4">
            <h3 className="font-display text-[16px] font-bold text-tertiary">
              Links Rápidos
            </h3>
            <ul className="space-y-4 text-[14px]">
              <li>
                <Link to="/" className="text-paragraph hover:text-secondary transition-colors">
                  Sobre o Fórum
                </Link>
              </li>
              <li>
                <Link to="/programa" className="text-paragraph hover:text-secondary transition-colors">
                  Programa Completo
                </Link>
              </li>
              <li>
                <Link to="/patrocinador" className="text-paragraph hover:text-secondary transition-colors">
                  Patrocínios
                </Link>
              </li>
              <li>
                <Link to="/concurso" className="text-paragraph hover:text-secondary transition-colors">
                  Imprensa
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6 md:col-span-4">
            <h3 className="font-display text-[16px] font-bold text-tertiary">
              Contactos
            </h3>
            <ul className="space-y-5 text-[14px]">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <a href="mailto:info@narisrec.co.ao" className="text-paragraph hover:text-secondary transition-colors">
                  info@narisrec.co.ao
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <a href="tel:+244937680537" className="text-paragraph hover:text-secondary transition-colors">
                  +244 937 680 537
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-paragraph leading-relaxed">
                  Centro- Via Expressa Viana Cacuaco, Bairro Capalanga, Rua do Imbondeiro
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[14px] text-paragraph">
          <p>
            &copy; 2026 E-Waste Forum Angola. Todos os direitos reservados.
          </p>
          <div className="flex gap-8">
            <Link to="#" className="text-paragraph hover:text-secondary transition-colors">
              Termos e Condições
            </Link>
            <Link to="#" className="text-paragraph hover:text-secondary transition-colors">
              Privacidade
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
